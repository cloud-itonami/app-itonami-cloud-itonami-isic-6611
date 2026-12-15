export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6611" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-661-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketadministrationisic6611" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6611" as const;
export const ONTOLOGY_DISPLAY_NAME = "Financial Market Administration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6611 covering listing intake, surveillance screening, listing admission, and trade-halt lifting across a licensed exchange operator." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/market-administration-isic-6611-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ListingApplication": "entityId",
  "SurveillanceScreening": "entityId",
  "ListingAdmission": "entityId",
  "TradeHalt": "entityId",
  "ExchangeOperator": "entityId",
  "GovernancePhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-listing-application": {
    "objectType": "ListingApplication",
    "primaryKey": "entityId"
  },
  "execute-surveillance-screening": {
    "objectType": "SurveillanceScreening",
    "primaryKey": "entityId"
  },
  "grant-listing-admission": {
    "objectType": "ListingAdmission",
    "primaryKey": "entityId"
  },
  "impose-trade-halt": {
    "objectType": "TradeHalt",
    "primaryKey": "entityId"
  },
  "lift-trade-halt": {
    "objectType": "TradeHalt",
    "primaryKey": "entityId"
  },
  "advance-governance-phase": {
    "objectType": "GovernancePhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
