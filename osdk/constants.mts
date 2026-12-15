export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5920" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-592-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.soundrecordingmusicpublishing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5920" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 5920 Sound Recording & Music Publishing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for recording-studio and music-publishing back-office operations with proposal-only actor coordination, catalog verification, and staged rollout from read-only through production-rec" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sound-recording-music-publishing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CatalogEntry": "entityId",
  "ArtistContractRecord": "entityId",
  "ProductionRecord": "entityId",
  "GovernanceProposal": "entityId",
  "GovernorDecision": "entityId",
  "RolloutPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-catalog-entry": {
    "objectType": "CatalogEntry",
    "primaryKey": "entityId"
  },
  "submit-governance-proposal": {
    "objectType": "GovernanceProposal",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "log-production-record": {
    "objectType": "ProductionRecord",
    "primaryKey": "entityId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
