# Release History

## 1.0.1 (Unreleased)

### Features Added

### Breaking Changes

### Bugs Fixed

- Fixed `LogsQueryClient` ignoring the `audience` option and always requesting a token for the Azure public cloud, which broke authentication in sovereign clouds such as Azure Government. [#39506](https://github.com/Azure/azure-sdk-for-js/issues/39506)

### Other Changes

## 1.0.0 (2025-07-29)

### Features Added

- Initial release of `@azure/monitor-query-logs` package
- This package contains the logs querying functionality split from `@azure/monitor-query`
- Provides `LogsQueryClient` for querying Azure Monitor Logs using KQL (Kusto Query Language)
- Supports querying Azure Log Analytics workspaces and resource-centric queries
- Includes batch query capabilities for multiple queries
