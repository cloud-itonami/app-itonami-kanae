export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kanae" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kanae-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kanaefiscalflow" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKanae" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kanae Fiscal-Flow Ontology" as const;
export const ONTOLOGY_SUMMARY = "Aggregate-first government fiscal-flow assembly and visualization ontology for the Kanae (鼎) actor, modeling disclosed fund flows, method notes, charter gates, and visualization manifests without adju" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kanae-fiscal-flow-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FundFlowEdge": "edgeId",
  "FiscalNode": "nodeId",
  "MethodNote": "noteId",
  "CharterGate": "gateId",
  "VisualizationManifest": "manifestId",
  "FlowNarrative": "narrativeId"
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
  "publish-flow-narrative": {
    "objectType": "FlowNarrative",
    "primaryKey": "narrativeId"
  },
  "generate-visualization": {
    "objectType": "VisualizationManifest",
    "primaryKey": "manifestId"
  },
  "project-yoro": {
    "objectType": "FundFlowEdge",
    "primaryKey": "edgeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
