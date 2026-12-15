// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { PaloAltoNetworksCloudngfw } from "@azure/arm-paloaltonetworksngfw";
import { DefaultAzureCredential } from "@azure/identity";

/**
 * This sample demonstrates how to create a FirewallResource
 *
 * @summary create a FirewallResource
 * x-ms-original-file: 2026-11-27-preview/Firewalls_CreateOrUpdate_AiGateway.json
 */
async function firewallsCreateOrUpdateAiGateway(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000001";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.firewalls.createOrUpdate("example-rg", "firewall1", {
    location: "eastus",
    identity: {
      type: "UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.ManagedIdentity/userAssignedIdentities/firewall-identity":
          {},
      },
    },
    dnsSettings: {},
    networkProfile: {
      networkType: "VNET",
      enableEgressNat: "ENABLED",
      publicIps: [
        {
          resourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.Network/publicIPAddresses/firewall-ip",
        },
      ],
    },
    marketplaceDetails: { offerId: "example-offer", publisherId: "example-publisher" },
    planData: { billingCycle: "MONTHLY", planId: "example-airsm-plan" },
    aigwConfig: {
      name: "gateway1",
      fqdnPrefix: "gateway1",
      publicIp: {
        resourceId:
          "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.Network/publicIPAddresses/gateway-ip",
      },
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a FirewallResource
 *
 * @summary create a FirewallResource
 * x-ms-original-file: 2026-11-27-preview/Firewalls_CreateOrUpdate_AiGateway_Update.json
 */
async function firewallsCreateOrUpdateAiGatewayUpdate(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "00000000-0000-0000-0000-000000000001";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.firewalls.createOrUpdate("example-rg", "firewall1", {
    location: "eastus",
    tags: { environment: "production" },
    identity: {
      type: "UserAssigned",
      userAssignedIdentities: {
        "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.ManagedIdentity/userAssignedIdentities/firewall-identity":
          {},
      },
    },
    dnsSettings: {},
    networkProfile: {
      networkType: "VNET",
      enableEgressNat: "ENABLED",
      publicIps: [
        {
          resourceId:
            "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.Network/publicIPAddresses/firewall-ip",
        },
      ],
    },
    marketplaceDetails: { offerId: "example-offer", publisherId: "example-publisher" },
    planData: { billingCycle: "MONTHLY", planId: "example-airsm-plan" },
    aigwConfig: {
      name: "gateway1",
      fqdnPrefix: "gateway1",
      publicIp: {
        resourceId:
          "/subscriptions/00000000-0000-0000-0000-000000000001/resourceGroups/example-rg/providers/Microsoft.Network/publicIPAddresses/gateway-ip",
      },
      port: 8788,
    },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a FirewallResource
 *
 * @summary create a FirewallResource
 * x-ms-original-file: 2026-11-27-preview/Firewalls_CreateOrUpdate_MaximumSet_Gen.json
 */
async function firewallsCreateOrUpdateMaximumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "2bf4a339-294d-4c25-b0b2-ef649e9f5c27";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.firewalls.createOrUpdate("firewall-rg", "firewall1", {
    identity: {
      type: "None",
      userAssignedIdentities: { key16: { clientId: "aaaa", principalId: "aaaaaaaaaaaaaaa" } },
    },
    location: "eastus",
    associatedRulestack: { location: "eastus", resourceId: "lrs1", rulestackId: "PANRSID" },
    firewallSku: "PREMIUM",
    dnsSettings: {
      dnsServers: [
        {
          address: "20.22.92.111",
          resourceId:
            "/subscriptions/01c7d41f-afaf-464e-8a8b-5c6f9f98cee8/resourceGroups/mj-liftr-integration/providers/Microsoft.Network/publicIPAddresses/mj-liftr-integration-egressNatIp1",
        },
      ],
      enableDnsProxy: "DISABLED",
      enabledDnsType: "CUSTOM",
    },
    frontEndSettings: [
      {
        name: "frontendsetting11",
        backendConfiguration: {
          address: {
            address: "20.22.32.136",
            resourceId:
              "/subscriptions/01c7d41f-afaf-464e-8a8b-5c6f9f98cee8/resourceGroups/mj-liftr-integration/providers/Microsoft.Network/publicIPAddresses/mj-liftr-integration-frontendSettingIp2",
          },
          port: "80",
        },
        frontendConfiguration: {
          address: {
            address: "20.22.91.251",
            resourceId:
              "/subscriptions/01c7d41f-afaf-464e-8a8b-5c6f9f98cee8/resourceGroups/mj-liftr-integration/providers/Microsoft.Network/publicIPAddresses/mj-liftr-integration-frontendSettingIp1",
          },
          port: "80",
        },
        protocol: "TCP",
        idleTimeoutInMinutes: 15,
        tcpReset: "Disabled",
        loadDistribution: "SourceIP",
      },
    ],
    isPanoramaManaged: "TRUE",
    marketplaceDetails: {
      marketplaceSubscriptionStatus: "PendingFulfillmentStart",
      offerId: "liftr-pan-ame-test",
      publisherId: "isvtestuklegacy",
    },
    networkProfile: {
      egressNatIp: [
        {
          address: "20.22.92.111",
          resourceId:
            "/subscriptions/01c7d41f-afaf-464e-8a8b-5c6f9f98cee8/resourceGroups/mj-liftr-integration/providers/Microsoft.Network/publicIPAddresses/mj-liftr-integration-egressNatIp1",
        },
      ],
      enableEgressNat: "ENABLED",
      networkType: "VNET",
      privateSourceNatRulesDestination: ["20.22.92.11"],
      publicIps: [
        {
          address: "20.22.92.11",
          resourceId:
            "/subscriptions/01c7d41f-afaf-464e-8a8b-5c6f9f98cee8/resourceGroups/mj-liftr-integration/providers/Microsoft.Network/publicIPAddresses/mj-liftr-integration-PublicIp1",
        },
      ],
      trustedRanges: ["20.22.92.11"],
      vnetConfiguration: {
        ipOfTrustSubnetForUdr: {
          address: "10.1.1.0/24",
          resourceId:
            "/subscriptions/2bf4a339-294d-4c25-b0b2-ef649e9f5c27/resourceGroups/os-liftr-integration/providers/Microsoft.Network/virtualNetworks/os-liftr-integration-vnet/subnets/os-liftr-integration-untrust-subnet",
        },
        trustSubnet: {
          addressSpace: "10.1.1.0/24",
          resourceId:
            "/subscriptions/2bf4a339-294d-4c25-b0b2-ef649e9f5c27/resourceGroups/os-liftr-integration/providers/Microsoft.Network/virtualNetworks/os-liftr-integration-vnet/subnets/os-liftr-integration-trust-subnet",
        },
        unTrustSubnet: {
          addressSpace: "10.1.1.0/24",
          resourceId:
            "/subscriptions/2bf4a339-294d-4c25-b0b2-ef649e9f5c27/resourceGroups/os-liftr-integration/providers/Microsoft.Network/virtualNetworks/os-liftr-integration-vnet/subnets/os-liftr-integration-untrust-subnet",
        },
        vnet: {
          addressSpace: "10.1.0.0/16",
          resourceId:
            "/subscriptions/2bf4a339-294d-4c25-b0b2-ef649e9f5c27/resourceGroups/os-liftr-integration/providers/Microsoft.Network/virtualNetworks/os-liftr-integration-vnet",
        },
      },
      vwanConfiguration: {
        ipOfTrustSubnetForUdr: {
          address: "10.1.1.0/24",
          resourceId:
            "/subscriptions/2bf4a339-294d-4c25-b0b2-ef649e9f5c27/resourceGroups/os-liftr-integration/providers/Microsoft.Network/virtualNetworks/os-liftr-integration-vnet/subnets/os-liftr-integration-untrust-subnet",
        },
        networkVirtualApplianceId: "2bf4a339-294d-4c25-b0b2-ef649e9f5c12",
        trustSubnet: {
          addressSpace: "10.1.1.0/24",
          resourceId:
            "/subscriptions/2bf4a339-294d-4c25-b0b2-ef649e9f5c27/resourceGroups/os-liftr-integration/providers/Microsoft.Network/virtualNetworks/os-liftr-integration-vnet/subnets/os-liftr-integration-trust-subnet",
        },
        unTrustSubnet: {
          addressSpace: "10.1.1.0/24",
          resourceId:
            "/subscriptions/2bf4a339-294d-4c25-b0b2-ef649e9f5c27/resourceGroups/os-liftr-integration/providers/Microsoft.Network/virtualNetworks/os-liftr-integration-vnet/subnets/os-liftr-integration-untrust-subnet",
        },
        vHub: {
          addressSpace: "10.1.1.0/24",
          resourceId:
            "/subscriptions/2bf4a339-294d-4c25-b0b2-ef649e9f5c27/resourceGroups/os-liftr-integration/providers/Microsoft.Network/virtualNetworks/os-liftr-integration-vnet/subnets/os-liftr-integration-untrust-subnet",
        },
      },
      outboundIdleTimeoutInMinutes: 20,
      outboundTcpReset: "Enabled",
    },
    panEtag: "2bf4a339-294d-4c25-b0b2-ef649e9f5c12",
    panoramaConfig: { configString: "bas64EncodedString" },
    planData: { billingCycle: "MONTHLY", planId: "liftrpantestplan", usageType: "PAYG" },
    sessionDrainTimeoutInMinutes: 30,
    tags: { tagName: "value" },
  });
  console.log(result);
}

/**
 * This sample demonstrates how to create a FirewallResource
 *
 * @summary create a FirewallResource
 * x-ms-original-file: 2026-11-27-preview/Firewalls_CreateOrUpdate_MinimumSet_Gen.json
 */
async function firewallsCreateOrUpdateMinimumSetGen(): Promise<void> {
  const credential = new DefaultAzureCredential();
  const subscriptionId = "2bf4a339-294d-4c25-b0b2-ef649e9f5c27";
  const client = new PaloAltoNetworksCloudngfw(credential, subscriptionId);
  const result = await client.firewalls.createOrUpdate("firewall-rg", "firewall1", {
    location: "eastus",
    dnsSettings: {},
    marketplaceDetails: { offerId: "liftr-pan-ame-test", publisherId: "isvtestuklegacy" },
    networkProfile: {
      enableEgressNat: "ENABLED",
      networkType: "VNET",
      publicIps: [
        {
          address: "20.22.92.11",
          resourceId:
            "/subscriptions/01c7d41f-afaf-464e-8a8b-5c6f9f98cee8/resourceGroups/mj-liftr-integration/providers/Microsoft.Network/publicIPAddresses/mj-liftr-integration-PublicIp1",
        },
      ],
    },
    planData: { billingCycle: "MONTHLY", planId: "liftrpantestplan" },
  });
  console.log(result);
}

async function main(): Promise<void> {
  await firewallsCreateOrUpdateAiGateway();
  await firewallsCreateOrUpdateAiGatewayUpdate();
  await firewallsCreateOrUpdateMaximumSetGen();
  await firewallsCreateOrUpdateMinimumSetGen();
}

main().catch(console.error);
