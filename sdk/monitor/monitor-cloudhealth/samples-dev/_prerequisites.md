- Use Node.js 22 or later.
- Have a provisioned **Azure Cloud Health Monitor** resource and an existing entity in its health model. These samples do not create resources, entities, or model configuration.
- Obtain the complete data-plane endpoint from your resource administrator. Use it exactly as provided rather than constructing an endpoint or using an Azure Resource Manager resource ID.
- Use a dedicated test entity and an external signal representing application response latency in milliseconds. Use the same entity and signal names in all three programs. Submitting a report updates that signal's current observation; an unknown signal name creates an external signal instance. To observe its contribution to entity health, configure the model to include that signal.
- Grant your Microsoft Entra identity the data-plane permissions needed to submit reports and read entity diagnostics and signal history. Subscription management permissions alone might not grant data-plane access.

The programs use `DefaultAzureCredential`. For local development, authenticate with `az login` using the [Azure CLI](https://learn.microsoft.com/cli/azure/authenticate-azure-cli-interactively). In Azure, prefer a managed identity with the required permissions. Do not put credentials in the sample source or commit your `.env` file.

Copy `sample.env` to `.env` in the directory from which you run the programs, then fill in the following values:

| Environment variable       | Used by                | Value                                                                               |
| -------------------------- | ---------------------- | ----------------------------------------------------------------------------------- |
| `CLOUD_HEALTH_ENDPOINT`    | All samples            | Complete data-plane endpoint of the provisioned resource.                           |
| `CLOUD_HEALTH_ENTITY_NAME` | All samples            | Existing entity name from the health model.                                         |
| `CLOUD_HEALTH_SIGNAL_NAME` | Submission and history | External latency signal name on that entity.                                        |
| `CLOUD_HEALTH_LATENCY_MS`  | Submission             | Actual measured response latency in milliseconds, as a finite, non-negative number. |

`submitHealthReport` classifies the supplied measurement locally: below 500 ms is `Healthy`, at least 500 ms but below 1000 ms is `Degraded`, and 1000 ms or more is `Unhealthy`. Adjust these illustrative thresholds for your application. The submitted state is authoritative; `evaluationRules` records the sender's thresholds but does not configure service-side rules. The sample report expires after five minutes.

`getEntityDiagnostics` reads the current snapshot and diagnosis evidence with a maximum dependency depth of one. `listSignalHistoryByPage` reads the previous 24 hours, requests up to 100 observations per page, and cancels the operation after 30 seconds. History may be empty if there are no processed observations in that window.
