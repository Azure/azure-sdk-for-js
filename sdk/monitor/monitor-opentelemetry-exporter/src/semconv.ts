// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

// Incubating definitions copied from OpenTelemetry JS semconv 1.45.0:
// https://github.com/open-telemetry/opentelemetry-js/blob/semconv/v1.45.0/semantic-conventions/src/experimental_attributes.ts
// When upgrading, import any newly stable constants directly from @opentelemetry/semantic-conventions.

export const ATTR_AZ_NAMESPACE = "az.namespace";
export const ATTR_CLOUD_PLATFORM = "cloud.platform";
export const ATTR_CLOUD_RESOURCE_ID = "cloud.resource_id";
export const ATTR_DB_NAME = "db.name";
export const ATTR_DB_OPERATION = "db.operation";
export const ATTR_DB_STATEMENT = "db.statement";
export const ATTR_DB_SYSTEM = "db.system";
export const ATTR_DEVICE_ID = "device.id";
export const ATTR_DEVICE_MODEL_NAME = "device.model.name";
export const ATTR_ENDUSER_ID = "enduser.id";
export const ATTR_ENDUSER_PSEUDO_ID = "enduser.pseudo.id";
export const ATTR_GEN_AI_EVALUATION_EXPLANATION = "gen_ai.evaluation.explanation";
export const ATTR_GEN_AI_INPUT_MESSAGES = "gen_ai.input.messages";
export const ATTR_GEN_AI_OUTPUT_MESSAGES = "gen_ai.output.messages";
export const ATTR_GEN_AI_SYSTEM_INSTRUCTIONS = "gen_ai.system_instructions";
export const ATTR_GEN_AI_TOOL_CALL_ARGUMENTS = "gen_ai.tool.call.arguments";
export const ATTR_GEN_AI_TOOL_CALL_RESULT = "gen_ai.tool.call.result";
export const ATTR_GEN_AI_TOOL_DEFINITIONS = "gen_ai.tool.definitions";
export const ATTR_HOST_ID = "host.id";
export const ATTR_HTTP_CLIENT_IP = "http.client_ip";
export const ATTR_HTTP_FLAVOR = "http.flavor";
export const ATTR_HTTP_HOST = "http.host";
export const ATTR_HTTP_METHOD = "http.method";
export const ATTR_HTTP_SCHEME = "http.scheme";
export const ATTR_HTTP_STATUS_CODE = "http.status_code";
export const ATTR_HTTP_TARGET = "http.target";
export const ATTR_HTTP_URL = "http.url";
export const ATTR_HTTP_USER_AGENT = "http.user_agent";
export const ATTR_MESSAGING_DESTINATION_NAME = "messaging.destination.name";
export const ATTR_NET_HOST_IP = "net.host.ip";
export const ATTR_NET_HOST_NAME = "net.host.name";
export const ATTR_NET_HOST_PORT = "net.host.port";
export const ATTR_NET_PEER_IP = "net.peer.ip";
export const ATTR_NET_PEER_NAME = "net.peer.name";
export const ATTR_NET_PEER_PORT = "net.peer.port";
export const ATTR_NET_TRANSPORT = "net.transport";
export const ATTR_OS_TYPE = "os.type";
export const ATTR_PEER_SERVICE = "peer.service";
export const ATTR_RPC_GRPC_STATUS_CODE = "rpc.grpc.status_code";
export const ATTR_RPC_SYSTEM = "rpc.system";
export const ATTR_SERVER_SERVICE_NAME = "server.service.name";
export const ATTR_SESSION_ID = "session.id";
export const ATTR_USER_AGENT_SYNTHETIC_TYPE = "user_agent.synthetic.type";
export const ATTR_USER_HASH = "user.hash";
export const ATTR_USER_ID = "user.id";
export const CLOUD_PLATFORM_VALUE_AZURE_VM = "azure.vm";
export const DB_SYSTEM_NAME_VALUE_DERBY = "derby";
export const DB_SYSTEM_NAME_VALUE_H2DATABASE = "h2database";
export const DB_SYSTEM_NAME_VALUE_HSQLDB = "hsqldb";
export const DB_SYSTEM_NAME_VALUE_IBM_DB2 = "ibm.db2";
export const DB_SYSTEM_NAME_VALUE_ORACLE_DB = "oracle.db";
export const DB_SYSTEM_NAME_VALUE_OTHER_SQL = "other_sql";
export const DB_SYSTEM_NAME_VALUE_SQLITE = "sqlite";
