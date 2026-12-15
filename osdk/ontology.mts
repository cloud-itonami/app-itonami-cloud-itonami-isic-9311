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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9311 under ADR-2608130100 and ADR-0093.",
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

export const objFacilityIntake = defineObject({
  apiName: "FacilityIntake",
  displayName: "Facility Intake Record",
  pluralDisplayName: "Facility Intake Records",
  description: "Represents a sports facility operator's initial registration and intake submission for ISIC 9311 classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    facilityName: str(),
    submissionTimestamp: ts(),
    isicCode: str(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Evaluates regulatory jurisdiction and compliance requirements for a sports facility under local authority oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    complianceScore: dbl(),
    assessmentDate: ts(),
    requiresPermit: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionScreening = defineObject({
  apiName: "InspectionScreening",
  displayName: "Post-Hold Inspection Screening",
  pluralDisplayName: "Post-Hold Inspection Screenings",
  description: "Screening record for post-hold safety and operational inspections of sports facilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningType: str(),
    screeningDate: ts(),
    findingsCount: int(),
    passed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityUseAuthorization = defineObject({
  apiName: "FacilityUseAuthorization",
  displayName: "Facility Use Authorization",
  pluralDisplayName: "Facility Use Authorizations",
  description: "Authorization record granting permission for facility use under ISIC 9311 operational standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorizationLevel: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernorPolicy = defineObject({
  apiName: "SafetyGovernorPolicy",
  displayName: "Safety Governor Policy",
  pluralDisplayName: "Safety Governor Policys",
  description: "Policy definition for the facility-safety governor that governs inspection thresholds and authorization rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyVersion: str(),
    minInspectionScore: dbl(),
    maxFindingsThreshold: int(),
    enforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit trail entry recording governance decisions and operational events for transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacilityIntakeHasAssessment = defineLink({
  apiName: "facilityIntakeHasAssessment",
  one: {
    object: objFacilityIntake,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentTriggersScreening = defineLink({
  apiName: "assessmentTriggersScreening",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionScreening,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningFeedsAuthorization = defineLink({
  apiName: "screeningFeedsAuthorization",
  one: {
    object: objInspectionScreening,
    metadata: {
      apiName: "authorizations",
      displayName: "authorizations",
      pluralDisplayName: "authorizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityUseAuthorization,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGovernsAuthorization = defineLink({
  apiName: "governorPolicyGovernsAuthorization",
  one: {
    object: objSafetyGovernorPolicy,
    metadata: {
      apiName: "governedAuthorizations",
      displayName: "governedAuthorizations",
      pluralDisplayName: "governedAuthorizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityUseAuthorization,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsEvent = defineLink({
  apiName: "auditEntryRecordsEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedEntries",
      displayName: "recordedEntries",
      pluralDisplayName: "recordedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityUseAuthorization,
    metadata: {
      apiName: "auditedAuthorization",
      displayName: "auditedAuthorization",
      pluralDisplayName: "auditedAuthorization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitFacilityIntake = defineCreateObjectAction({
  objectType: objFacilityIntake,
  apiName: "submit-facility-intake",
  displayName: "Submit Facility Intake",
  description: "Creates a new facility intake record for a licensed venue operator under ISIC 9311.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    facilityName: reqStr(),
    submissionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "run-jurisdiction-assessment",
  displayName: "Run Jurisdiction Assessment",
  description: "Executes a regulatory jurisdiction assessment against a facility intake record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    complianceScore: reqDbl(),
    assessmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductInspectionScreening = defineCreateObjectAction({
  objectType: objInspectionScreening,
  apiName: "conduct-inspection-screening",
  displayName: "Conduct Inspection Screening",
  description: "Initiates a post-hold safety and operational inspection screening for a facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningType: reqStr(),
    screeningDate: reqTs(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueUseAuthorization = defineCreateObjectAction({
  objectType: objFacilityUseAuthorization,
  apiName: "issue-use-authorization",
  displayName: "Issue Facility Use Authorization",
  description: "Issues a facility-use authorization after all prerequisite screenings and assessments pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorizationLevel: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeUseAuthorization = defineCreateObjectAction({
  objectType: objFacilityUseAuthorization,
  apiName: "revoke-use-authorization",
  displayName: "Revoke Facility Use Authorization",
  description: "Revokes an active facility-use authorization when safety thresholds are breached.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorizationLevel: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable audit trail entry recording a governance or operational event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
