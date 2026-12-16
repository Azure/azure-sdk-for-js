After running `submitHealthReport`, run `getEntityDiagnostics` and `listSignalHistoryByPage` using the same environment. For TypeScript, execute the compiled programs with `node dist/getEntityDiagnostics.js` and `node dist/listSignalHistoryByPage.js`. For JavaScript, use `node getEntityDiagnostics.js` and `node listSignalHistoryByPage.js`.

The read programs do not resubmit the report. Rerun them later if ingestion is still processing. The samples do not delete resources or change model configuration; the submitted observation expires after five minutes.
