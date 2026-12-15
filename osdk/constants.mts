export const REPO_FULL_NAME = "cloud-itonami/app-itonami-busshi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-busshi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.busshicommodityobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBusshi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Busshi Commodity Observatory" as const;
export const ONTOLOGY_SUMMARY = "A governed, observation-only ontology that mirrors world commodity and raw-materials supply concentration and multi-generational resilience risk into the kotoba Datom log." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/busshi-commodity-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommodityMaterial": "entityId",
  "SupplyConcentrationObservation": "entityId",
  "ResilienceAssessment": "entityId",
  "KotobaDatomEntry": "entityId",
  "SocialPublicationRecord": "entityId",
  "IeFlowState": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-commodity-observation": {
    "objectType": "SupplyConcentrationObservation",
    "primaryKey": "entityId"
  },
  "compute-resilience-assessment": {
    "objectType": "ResilienceAssessment",
    "primaryKey": "entityId"
  },
  "emit-kotoba-datom": {
    "objectType": "KotobaDatomEntry",
    "primaryKey": "entityId"
  },
  "publish-observation-artifact": {
    "objectType": "SocialPublicationRecord",
    "primaryKey": "entityId"
  },
  "advance-ie-flow-state": {
    "objectType": "IeFlowState",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
