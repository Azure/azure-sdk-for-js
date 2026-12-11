# Copyright (c) Microsoft Corporation. All rights reserved.
# Licensed under the MIT License.

# IMPORTANT: Do not invoke this file directly. Please instead run eng/New-TestResources.ps1 from the repository root.

param(
  [Parameter()]
  [hashtable] $DeploymentOutputs,

  [Parameter()]
  [switch] $CI = ($null -ne $env:SYSTEM_TEAMPROJECTID),

  [Parameter(Mandatory = $true)]
  [ValidateNotNullOrEmpty()]
  [string] $SubscriptionId,

  [Parameter(Mandatory = $true)]
  [ValidateNotNullOrEmpty()]
  [string] $TenantId,

  [Parameter()]
  [ValidatePattern('^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$')]
  [string] $TestApplicationId,

  [Parameter(Mandatory = $true)]
  [ValidateNotNullOrEmpty()]
  [string] $Environment,

  # Captures any arguments from eng/New-TestResources.ps1 not declared here (no parameter errors).
  [Parameter(ValueFromRemainingArguments = $true)]
  $RemainingArguments
)

if ([string]::IsNullOrEmpty($DeploymentOutputs['IDENTITY_WEBAPP_NAME'])) {
    Write-Host "Skipping post-provisioning script because resources weren't deployed"
    exit
}

$MIClientId = $DeploymentOutputs['IDENTITY_USER_DEFINED_CLIENT_ID']
$MIName = $DeploymentOutputs['IDENTITY_USER_DEFINED_IDENTITY_NAME']
$MIId = $DeploymentOutputs['IDENTITY_USER_DEFINED_IDENTITY']
$MIObjectId = $DeploymentOutputs['IDENTITY_USER_DEFINED_OBJECT_ID']
$saAccountName = 'workload-identity-sa'
$podName = $DeploymentOutputs['IDENTITY_AKS_POD_NAME']
$identityBindingPodName = $DeploymentOutputs['IDENTITY_AKS_IDENTITY_BINDING_POD_NAME']
$identityResourceGroup = $DeploymentOutputs['IDENTITY_RESOURCE_GROUP']
$storageName1 = $DeploymentOutputs['IDENTITY_STORAGE_NAME_1']
$storageNameUserAssigned = $DeploymentOutputs['IDENTITY_STORAGE_NAME_USER_ASSIGNED']

$ErrorActionPreference = 'Continue'
$PSNativeCommandUseErrorActionPreference = $true

$webappRoot = "$PSScriptRoot/identity/integration" | Resolve-Path
$workingFolder = $webappRoot;

Write-Host "Working directory: $workingFolder"

if ($CI) {
  Write-Host "Logging in to service principal"
  az login --service-principal -u $TestApplicationId --tenant $TenantId --allow-no-subscriptions --federated-token $env:ARM_OIDC_TOKEN
  az account set --subscription $SubscriptionId
}

# Azure Functions app deployment
Write-Host "##[group]Deploying Azure Functions App"
Write-Host "Building the code for functions app"
Push-Location "$webappRoot/AzureFunctions/RunTest"
npm install
npm run build
Pop-Location
Write-Host "starting azure functions deployment"
Compress-Archive -Path "$workingFolder/AzureFunctions/RunTest/*"  -DestinationPath "$workingFolder/AzureFunctions/app.zip" -Force
az functionapp deployment source config-zip -g $identityResourceGroup -n $DeploymentOutputs['IDENTITY_FUNCTION_NAME'] --src "$workingFolder/AzureFunctions/app.zip"
Remove-Item -Force "$workingFolder/AzureFunctions/app.zip"
Write-Host "Deployed function app"
Write-Host "##[endgroup]"

Write-Host "##[group]Deploying Identity Web App"
Push-Location "$webappRoot/AzureWebApps"
npm install
npm run build
Pop-Location
$webappZip = "$workingFolder/AzureWebApps.zip"
Get-ChildItem -Path "$webappRoot/AzureWebApps" -Force -Exclude 'node_modules', '.azure' |
  Compress-Archive -DestinationPath $webappZip -Force
az webapp deploy --resource-group $identityResourceGroup --name $DeploymentOutputs['IDENTITY_WEBAPP_NAME'] --src-path $webappZip --type zip
Remove-Item -Force $webappZip
Write-Host "Deployed Identity Web App"
Write-Host "##[endgroup]"

Write-Host "##[group]Deploying Identity Docker image to ACR"
az acr login -n $DeploymentOutputs['IDENTITY_ACR_NAME']
$loginServer = $DeploymentOutputs['IDENTITY_ACR_LOGIN_SERVER']
$image = "$loginServer/identity-aks-test-image"

$kubernetesContext = "$workingFolder/AzureKubernetes"
$kubernetesNpmrc = "$kubernetesContext/.npmrc"
$sourceNpmrc = $env:NPM_CONFIG_USERCONFIG
if ([string]::IsNullOrEmpty($sourceNpmrc)) {
  $sourceNpmrc = Join-Path $HOME '.npmrc'
}

if (-not (Test-Path -LiteralPath $sourceNpmrc)) {
  throw "No authenticated npmrc found. Checked NPM_CONFIG_USERCONFIG and fallback path: '$sourceNpmrc'"
}

Write-Host "Copying authenticated .npmrc from $sourceNpmrc to $kubernetesNpmrc"
try {
  Copy-Item -Path $sourceNpmrc -Destination $kubernetesNpmrc -Force -ErrorAction Stop

  docker build --no-cache -t $image $kubernetesContext
  if ($LASTEXITCODE -ne 0) { throw "docker build failed with exit code $LASTEXITCODE" }

  docker push $image
  if ($LASTEXITCODE -ne 0) { throw "docker push failed with exit code $LASTEXITCODE" }
}
finally {
  Remove-Item -LiteralPath $kubernetesNpmrc -Force -ErrorAction SilentlyContinue
}

Write-Host "Deployed image to ACR"
Write-Host "##[endgroup]"

# TODO: VM test is consistently timing out — skip deployment until infra issue is resolved
# Write-Host "##[group]Deploying to VM"
# Write-Host "##vso[task.setvariable variable=IDENTITY_VM_PUBLIC_IP;]$($DeploymentOutputs['IDENTITY_VM_PUBLIC_IP'])"
# $uuid = [guid]::NewGuid().ToString()
# $vmScript = @"
# az login --identity --client-id $MIClientId --allow-no-subscriptions && \
# az acr login -n $($DeploymentOutputs['IDENTITY_ACR_NAME']) && \
# sudo docker run \
# -e IDENTITY_STORAGE_NAME=$storageName1 \
# -e IDENTITY_STORAGE_NAME_USER_ASSIGNED=$storageNameUserAssigned \
# -e IDENTITY_USER_DEFINED_IDENTITY=$MIId \
# -e IDENTITY_USER_DEFINED_CLIENT_ID=$MIClientId \
# -e IDENTITY_USER_DEFINED_OBJECT_ID=$MIObjectId \
# -p 80:8080 -d \
# $image && \
# /usr/bin/echo $uuid
# "@
# $output = az vm run-command invoke -g $identityResourceGroup -n $DeploymentOutputs['IDENTITY_VM_NAME'] --command-id RunShellScript --scripts "$vmScript" | Out-String
# Write-Host $output
# if (-not $output.Contains($uuid)) {
#   throw "couldn't start container on VM"
# }
# Write-Host "##[endgroup]"

Write-Host "##[group]Deploying Azure Container Instance"
az container create -g $identityResourceGroup -n $($DeploymentOutputs['IDENTITY_CONTAINER_INSTANCE_NAME']) --image $image `
  --acr-identity $MIId `
  --assign-identity $MIId `
  --cpu "1" `
  --ports 80 `
  --ip-address "Public" `
  --memory "1.0" `
  --os-type "Linux" `
  -e IDENTITY_STORAGE_NAME_USER_ASSIGNED=$storageNameUserAssigned `
  IDENTITY_USER_DEFINED_CLIENT_ID=$MIClientId `
  IDENTITY_FUNCTIONS_CUSTOMHANDLER_PORT=80

$aciIP = az container show -g $identityResourceGroup -n $DeploymentOutputs['IDENTITY_CONTAINER_INSTANCE_NAME'] --query ipAddress.ip --output tsv
Write-Host "##vso[task.setvariable variable=IDENTITY_ACI_IP;]$aciIP"

Write-Host "Deployed Azure Container Instance"
Write-Host "##[endgroup]"

Write-Host "##[group]Deploying to AKS Cluster"
az aks update -n $DeploymentOutputs['IDENTITY_AKS_CLUSTER_NAME'] -g $identityResourceGroup --attach-acr $DeploymentOutputs['IDENTITY_ACR_NAME']

# Get the aks cluster credentials
Write-Host "Getting AKS credentials"
az aks get-credentials --resource-group $identityResourceGroup --name $DeploymentOutputs['IDENTITY_AKS_CLUSTER_NAME']

#Get the aks cluster OIDC issuer
Write-Host "Getting AKS OIDC issuer"
$AKS_OIDC_ISSUER = az aks show -n $DeploymentOutputs['IDENTITY_AKS_CLUSTER_NAME'] -g $identityResourceGroup --query "oidcIssuerProfile.issuerUrl" -otsv


# Create the federated identity
Write-Host "Creating federated identity"
az identity federated-credential create --name $MIName --identity-name $MIName --resource-group $identityResourceGroup --issuer $AKS_OIDC_ISSUER --subject system:serviceaccount:default:workload-identity-sa --audiences api://AzureADTokenExchange

# Build the kubernetes deployment yaml
$kubeConfig = @"
apiVersion: v1
kind: ServiceAccount
metadata:
  annotations:
    azure.workload.identity/client-id: $MIClientId
  name: $saAccountName
  namespace: default
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: use-mi-$MIClientId
rules:
- apiGroups:
  - cid.wi.aks.azure.com
  resources:
  - $MIClientId
  verbs:
  - use-managed-identity
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: use-mi-$MIClientId
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: use-mi-$MIClientId
subjects:
- kind: ServiceAccount
  name: $saAccountName
  namespace: default
---
apiVersion: v1
kind: Pod
metadata:
  name: $podName
  namespace: default
  labels:
    azure.workload.identity/use: "true"
spec:
  serviceAccountName: $saAccountName
  containers:
  - name: $podName
    image: $image
    env:
    - name: IDENTITY_STORAGE_NAME_USER_ASSIGNED
      value: "$storageNameUserAssigned"
    - name: IDENTITY_USER_DEFINED_CLIENT_ID
      value: "$MIClientId"
    - name: IDENTITY_FUNCTIONS_CUSTOMHANDLER_PORT
      value: "80"
    ports:
    - containerPort: 80
  nodeSelector:
    kubernetes.io/os: linux
---
apiVersion: v1
kind: Pod
metadata:
  name: $identityBindingPodName
  namespace: default
  labels:
    azure.workload.identity/use: "true"
  annotations:
    azure.workload.identity/use-identity-binding: "true"
spec:
  serviceAccountName: $saAccountName
  containers:
  - name: $identityBindingPodName
    image: $image
    env:
    - name: IDENTITY_STORAGE_NAME_USER_ASSIGNED
      value: "$storageNameUserAssigned"
    - name: IDENTITY_USER_DEFINED_CLIENT_ID
      value: "$MIClientId"
    - name: IDENTITY_FUNCTIONS_CUSTOMHANDLER_PORT
      value: "80"
    ports:
    - containerPort: 80
  nodeSelector:
    kubernetes.io/os: linux
"@

Write-Host $kubeConfig
Set-Content -Path "$workingFolder/kubeconfig.yaml" -Value $kubeConfig

# Apply the config
kubectl apply -f "$workingFolder/kubeconfig.yaml" --overwrite=true
Write-Host "Applied kubeconfig.yaml"
kubectl wait --for=condition=Ready pod/$podName pod/$identityBindingPodName --timeout=5m
if ($LASTEXITCODE -ne 0) { throw "AKS test pods did not become ready within five minutes" }
Write-Host "##[endgroup]"
