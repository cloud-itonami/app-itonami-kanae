import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFiscalNode = defineObject({
  apiName: "FiscalNode",
  displayName: "Fiscal Node",
  pluralDisplayName: "Fiscal Nodes",
  description: "A disclosed government fiscal entity or sub-entity within the global flow graph, serving as a source or sink for fund movements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    jurisdictionCode: str(),
    disclosureLevel: str(),
    activeFlag: bool(),
    lastUpdated: ts(),
    edgeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFundFlowEdge = defineObject({
  apiName: "FundFlowEdge",
  displayName: "Fund Flow Edge",
  pluralDisplayName: "Fund Flow Edges",
  description: "A directed edge representing a disclosed monetary transfer between two fiscal nodes, carrying amount and provenance metadata.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    flowAmount: dbl(),
    currencyCode: str(),
    flowTimestamp: ts(),
    validatedFlag: bool(),
    gateId: str(),
    narrativeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A governance checkpoint that validates whether a set of fund flows conforms to disclosure charter rules before assembly.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    gateTimestamp: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlowNarrative = defineObject({
  apiName: "FlowNarrative",
  displayName: "Flow Narrative",
  pluralDisplayName: "Flow Narratives",
  description: "A rendered narrative document describing assembled fiscal flows in human-readable form, published for transparency.",
  primaryKeyPropertyApiName: "narrativeId",
  titlePropertyApiName: "narrativeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    narrativeId: str(),
    title: str(),
    bodyText: str(),
    publishedFlag: bool(),
    publishedAt: ts(),
    revisionCount: int(),
    manifestId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVisualizationManifest = defineObject({
  apiName: "VisualizationManifest",
  displayName: "Visualization Manifest",
  pluralDisplayName: "Visualization Manifests",
  description: "A declarative manifest specifying how fiscal flow data should be rendered visually, including layout and projection parameters.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    projectionType: str(),
    layoutConfig: str(),
    renderReadyFlag: bool(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMethodNote = defineObject({
  apiName: "MethodNote",
  displayName: "Method Note",
  pluralDisplayName: "Method Notes",
  description: "An annotation record documenting the methodology or assumptions behind a specific flow assembly or projection step.",
  primaryKeyPropertyApiName: "noteId",
  titlePropertyApiName: "noteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    noteId: str(),
    methodName: str(),
    noteBody: str(),
    authorActorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceFiscalNode = defineLink({
  apiName: "sourceFiscalNode",
  one: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "outgoingEdges",
      displayName: "outgoingEdges",
      pluralDisplayName: "outgoingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFiscalNode,
    metadata: {
      apiName: "sourceNodes",
      displayName: "sourceNodes",
      pluralDisplayName: "sourceNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const linkTargetFiscalNode = defineLink({
  apiName: "targetFiscalNode",
  one: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "incomingEdges",
      displayName: "incomingEdges",
      pluralDisplayName: "incomingEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFiscalNode,
    metadata: {
      apiName: "targetNodes",
      displayName: "targetNodes",
      pluralDisplayName: "targetNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const linkGovernedFlowEdge = defineLink({
  apiName: "governedFlowEdge",
  one: {
    object: objCharterGate,
    metadata: {
      apiName: "validatedEdges",
      displayName: "validatedEdges",
      pluralDisplayName: "validatedEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkNarrativeFlowEdge = defineLink({
  apiName: "narrativeFlowEdge",
  one: {
    object: objFlowNarrative,
    metadata: {
      apiName: "referencedEdges",
      displayName: "referencedEdges",
      pluralDisplayName: "referencedEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundFlowEdge,
    metadata: {
      apiName: "narrativeSource",
      displayName: "narrativeSource",
      pluralDisplayName: "narrativeSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "narrativeId",
});

export const linkManifestVisualization = defineLink({
  apiName: "manifestVisualization",
  one: {
    object: objVisualizationManifest,
    metadata: {
      apiName: "renderedNarratives",
      displayName: "renderedNarratives",
      pluralDisplayName: "renderedNarratives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlowNarrative,
    metadata: {
      apiName: "sourceManifest",
      displayName: "sourceManifest",
      pluralDisplayName: "sourceManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kanaeFiscalFlowToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kanaeFiscalFlowGovernedRecords",
      displayName: "kanaeFiscalFlowGovernedRecords",
      pluralDisplayName: "kanaeFiscalFlowGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFiscalNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kanaeFiscalFlowToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kanaeFiscalFlowDomainItems",
      displayName: "kanaeFiscalFlowDomainItems",
      pluralDisplayName: "kanaeFiscalFlowDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFiscalNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAssembleFundFlows = defineCreateObjectAction({
  objectType: objFundFlowEdge,
  apiName: "assemble-fund-flows",
  displayName: "Assemble Fund Flows",
  description: "Aggregates and assembles disclosed fund flow edges from source fiscal nodes into validated flow records.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    sourceNodeId: reqStr(),
    targetNodeId: reqStr(),
    flowAmount: reqDbl(),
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
  description: "Runs charter gate validation against a set of fund flow edges and records the validation digest and execution mode.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    gateTimestamp: reqTs(),
    statusLabel: reqStr(),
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
  description: "Produces a visualization manifest from validated flow edges and narrative data using the specified projection type.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    projectionType: reqStr(),
    layoutConfig: reqStr(),
    renderReadyFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProjectYoro = defineCreateObjectAction({
  objectType: objFiscalNode,
  apiName: "project-yoro",
  displayName: "Project Yoro",
  description: "Applies the yoro projection method to fiscal nodes to compute aggregate flow positions for visualization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    jurisdictionCode: reqStr(),
    disclosureLevel: reqStr(),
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
  description: "Marks a flow narrative as published, setting the published flag and recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    narrativeId: reqStr(),
    title: reqStr(),
    bodyText: reqStr(),
    publishedFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
