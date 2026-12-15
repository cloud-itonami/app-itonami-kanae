import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kanae under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFundFlowEdge = defineObject({
  apiName: "FundFlowEdge",
  displayName: "Fund Flow Edge",
  pluralDisplayName: "Fund Flow Edges",
  description: "A disclosed directional edge representing a single fiscal transfer between two fiscal nodes, assembled from source data and never adjudicated.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    amountYen: dbl(),
    fiscalPeriod: str(),
    disclosedAt: ts(),
    isVerified: bool(),
    nodeId: str(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFiscalNode = defineObject({
  apiName: "FiscalNode",
  displayName: "Fiscal Node",
  pluralDisplayName: "Fiscal Nodes",
  description: "A government or quasi-government fiscal entity that participates in fund flows as a source or target.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeName: str(),
    nodeType: str(),
    jurisdictionCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMethodNote = defineObject({
  apiName: "MethodNote",
  displayName: "Method Note",
  pluralDisplayName: "Method Notes",
  description: "A provenance note documenting the assembly method applied to produce a set of fund flow edges.",
  primaryKeyPropertyApiName: "noteId",
  titlePropertyApiName: "noteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    noteId: str(),
    methodName: str(),
    appliedAt: ts(),
    edgeCount: int(),
    isReproducible: bool(),
    edgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A governance checkpoint that validates whether a set of fund flows conforms to disclosure charter rules before publication.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    ruleExpression: str(),
    lastEvaluatedAt: ts(),
    passed: bool(),
    edgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVisualizationManifest = defineObject({
  apiName: "VisualizationManifest",
  displayName: "Visualization Manifest",
  pluralDisplayName: "Visualization Manifests",
  description: "A declarative manifest describing how a set of fund flow edges should be rendered for public visualization.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    title: str(),
    renderMode: str(),
    edgeFilter: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowNarrative = defineObject({
  apiName: "FlowNarrative",
  displayName: "Flow Narrative",
  pluralDisplayName: "Flow Narratives",
  description: "A narrative summary of a set of fund flows, assembled from method notes and charter gate results for public disclosure.",
  primaryKeyPropertyApiName: "narrativeId",
  titlePropertyApiName: "narrativeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    narrativeId: str(),
    summaryText: str(),
    periodLabel: str(),
    publishedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceOfFlow = defineLink({
  apiName: "sourceOfFlow",
  one: {
    object: objFiscalNode,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "sourceNode",
      displayName: "sourceNode",
      pluralDisplayName: "sourceNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkTargetOfFlow = defineLink({
  apiName: "targetOfFlow",
  one: {
    object: objFiscalNode,
    metadata: {
      apiName: "incomingEdges",
      displayName: "incomingEdges",
      pluralDisplayName: "incomingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "targetNode",
      displayName: "targetNode",
      pluralDisplayName: "targetNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkProducedByMethod = defineLink({
  apiName: "producedByMethod",
  one: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "methodNotes",
      displayName: "methodNotes",
      pluralDisplayName: "methodNotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMethodNote,
    metadata: {
      apiName: "edge",
      displayName: "edge",
      pluralDisplayName: "edge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const linkGatedByCharter = defineLink({
  apiName: "gatedByCharter",
  one: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "charterGates",
      displayName: "charterGates",
      pluralDisplayName: "charterGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterGate,
    metadata: {
      apiName: "edge",
      displayName: "edge",
      pluralDisplayName: "edge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const linkRenderedByManifest = defineLink({
  apiName: "renderedByManifest",
  one: {
    object: objVisualizationManifest,
    metadata: {
      apiName: "renderedEdges",
      displayName: "renderedEdges",
      pluralDisplayName: "renderedEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const actionAssembleFundFlows = defineCreateObjectAction({
  objectType: objFundFlowEdge,
  apiName: "assemble-fund-flows",
  displayName: "Assemble Fund Flows",
  description: "Trigger the assemble_flows method to produce new fund flow edges from source fiscal data.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    sourceNodeId: reqStr(),
    targetNodeId: reqStr(),
    amountYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCharterGate = defineCreateObjectAction({
  objectType: objCharterGate,
  apiName: "evaluate-charter-gate",
  displayName: "Evaluate Charter Gate",
  description: "Run the charter gate rule expression against current fund flow edges and update pass/fail status.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    ruleExpression: reqStr(),
    lastEvaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishFlowNarrative = defineCreateObjectAction({
  objectType: objFlowNarrative,
  apiName: "publish-flow-narrative",
  displayName: "Publish Flow Narrative",
  description: "Mark a flow narrative as published for public disclosure after all charter gates have passed.",
  status: "active",
  parameterConfiguration: {
    narrativeId: reqStr(),
    summaryText: reqStr(),
    periodLabel: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateVisualization = defineCreateObjectAction({
  objectType: objVisualizationManifest,
  apiName: "generate-visualization",
  displayName: "Generate Visualization",
  description: "Create a new visualization manifest from a set of verified fund flow edges.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    title: reqStr(),
    renderMode: reqStr(),
    edgeFilter: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProjectYoro = defineCreateObjectAction({
  objectType: objFundFlowEdge,
  apiName: "project-yoro",
  displayName: "Project Yoro",
  description: "Run the project_yoro method to produce projected fiscal flow edges for the next fiscal period.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    sourceNodeId: reqStr(),
    targetNodeId: reqStr(),
    amountYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
