# API Report Diff for browser runtime

This file contains only the differences from the Node.js API.
For the complete API surface, see the corresponding -node.api.md file.

```diff
===================================================================
--- NodeJS
+++ browser
@@ -11,9 +11,10 @@
 export interface ModelStatusOptionalParams extends OperationOptions {
 }
 
 // @public
-export function status(context: DataPlaneContext, options?: ModelStatusOptionalParams): Promise<QueryEchoResult>;
+function status_2(context: DataPlaneContext, options?: ModelStatusOptionalParams): Promise<QueryEchoResult>;
+export { status_2 as status }
 
 // (No @packageDocumentation comment for this package)
 
 ```

```