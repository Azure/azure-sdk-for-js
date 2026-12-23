// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

export type {
  KnowledgeBaseRetrievalContext,
  KnowledgeBaseRetrievalClientServiceConfiguration,
  KnowledgeBaseRetrievalClientOptionalParams,
} from "./knowledgeBaseRetrievalContext.js";
export {
  createKnowledgeBaseRetrieval,
  KnownSearchAudience,
} from "./knowledgeBaseRetrievalContext.js";
export { retrieveStream, retrieve } from "./operations.js";
export type { RetrieveStreamOptionalParams, RetrieveOptionalParams } from "./options.js";
