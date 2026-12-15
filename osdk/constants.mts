export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-931-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sportsfacilityoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sports Facility Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9311 sports-facility operations covering intake, jurisdiction assessment, post-hold inspection screening, and facility-use authorization." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sports-facility-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FacilityIntake": "entityId",
  "JurisdictionAssessment": "entityId",
  "InspectionScreening": "entityId",
  "FacilityUseAuthorization": "entityId",
  "SafetyGovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-facility-intake": {
    "objectType": "FacilityIntake",
    "primaryKey": "entityId"
  },
  "run-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "conduct-inspection-screening": {
    "objectType": "InspectionScreening",
    "primaryKey": "entityId"
  },
  "issue-use-authorization": {
    "objectType": "FacilityUseAuthorization",
    "primaryKey": "entityId"
  },
  "revoke-use-authorization": {
    "objectType": "FacilityUseAuthorization",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
