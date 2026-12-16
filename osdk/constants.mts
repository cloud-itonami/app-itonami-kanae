export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kanae" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kanae-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kanaefiscalflow" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKanae" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kanae Fiscal Flow Ontology" as const;
export const ONTOLOGY_SUMMARY = "Aggregate-first government fiscal-flow assembly and visualization ontology for the Kanae (鼎) actor, governing disclosed fund flows, charter gates, and narrative rendering without adjudication." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kanaeFiscalFlowToRepositoryAnchor",
    "fromObject": "FiscalNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kanaeFiscalFlowToCanonicalParent",
    "fromObject": "FiscalNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/kanae-fiscal-flow-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FiscalNode": "entityId",
  "FundFlowEdge": "edgeId",
  "CharterGate": "gateId",
  "FlowNarrative": "narrativeId",
  "VisualizationManifest": "manifestId",
  "MethodNote": "noteId"
} as const;
export const ACTION_BINDINGS = {
  "assemble-fund-flows": {
    "objectType": "FundFlowEdge",
    "primaryKey": "edgeId"
  },
  "evaluate-charter-gate": {
    "objectType": "CharterGate",
    "primaryKey": "gateId"
  },
  "generate-visualization": {
    "objectType": "VisualizationManifest",
    "primaryKey": "manifestId"
  },
  "project-yoro": {
    "objectType": "FiscalNode",
    "primaryKey": "entityId"
  },
  "publish-flow-narrative": {
    "objectType": "FlowNarrative",
    "primaryKey": "narrativeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
