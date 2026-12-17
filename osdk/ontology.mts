import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objListingApplication = defineObject({
  apiName: "ListingApplication",
  displayName: "Listing Application",
  pluralDisplayName: "Listing Applications",
  description: "A securities listing application submitted to the exchange for admission review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issuerName: str(),
    securityCode: str(),
    submittedAt: ts(),
    reviewStatus: str(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurveillanceScreening = defineObject({
  apiName: "SurveillanceScreening",
  displayName: "Surveillance Screening",
  pluralDisplayName: "Surveillance Screenings",
  description: "A regulatory screening record examining market conduct and compliance for a listing or trading entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningType: str(),
    riskScore: dbl(),
    screenedAt: ts(),
    anomalyCount: int(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objListingAdmission = defineObject({
  apiName: "ListingAdmission",
  displayName: "Listing Admission",
  pluralDisplayName: "Listing Admissions",
  description: "An admission decision record granting or denying a security listing on the exchange.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decision: str(),
    decidedAt: ts(),
    admissionFee: dbl(),
    listingDate: ts(),
    isConditional: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeHalt = defineObject({
  apiName: "TradeHalt",
  displayName: "Trade Halt",
  pluralDisplayName: "Trade Halts",
  description: "A regulatory trade-halt event imposed on a security to prevent disorderly trading.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    securityCode: str(),
    haltReason: str(),
    haltedAt: ts(),
    durationMinutes: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExchangeOperator = defineObject({
  apiName: "ExchangeOperator",
  displayName: "Exchange Operator",
  pluralDisplayName: "Exchange Operators",
  description: "A licensed exchange operator entity authorized to administer financial market activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    licensedAt: ts(),
    isCompliant: bool(),
    jurisdiction: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePhase = defineObject({
  apiName: "GovernancePhase",
  displayName: "Governance Phase",
  pluralDisplayName: "Governance Phases",
  description: "A phase in the market-administration governance lifecycle tracked by the state graph runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    enteredAt: ts(),
    completedAt: ts(),
    superstepCount: int(),
    isTerminal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationForAdmission = defineLink({
  apiName: "applicationForAdmission",
  one: {
    object: objListingApplication,
    metadata: {
      apiName: "admissions",
      displayName: "admissions",
      pluralDisplayName: "admissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListingAdmission,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScreeningForApplication = defineLink({
  apiName: "screeningForApplication",
  one: {
    object: objSurveillanceScreening,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListingApplication,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHaltOnSecurity = defineLink({
  apiName: "haltOnSecurity",
  one: {
    object: objTradeHalt,
    metadata: {
      apiName: "halts",
      displayName: "halts",
      pluralDisplayName: "halts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListingAdmission,
    metadata: {
      apiName: "admission",
      displayName: "admission",
      pluralDisplayName: "admission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorOversees = defineLink({
  apiName: "operatorOversees",
  one: {
    object: objExchangeOperator,
    metadata: {
      apiName: "admissions",
      displayName: "admissions",
      pluralDisplayName: "admissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objListingAdmission,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGoverns = defineLink({
  apiName: "phaseGoverns",
  one: {
    object: objGovernancePhase,
    metadata: {
      apiName: "operators",
      displayName: "operators",
      pluralDisplayName: "operators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExchangeOperator,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitListingApplication = defineCreateObjectAction({
  objectType: objListingApplication,
  apiName: "submit-listing-application",
  displayName: "Submit Listing Application",
  description: "Creates a new listing application record and transitions it to pending review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuerName: reqStr(),
    securityCode: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSurveillanceScreening = defineCreateObjectAction({
  objectType: objSurveillanceScreening,
  apiName: "execute-surveillance-screening",
  displayName: "Execute Surveillance Screening",
  description: "Runs an automated compliance screening against a listing application and records results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningType: reqStr(),
    riskScore: reqDbl(),
    screenedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantListingAdmission = defineCreateObjectAction({
  objectType: objListingAdmission,
  apiName: "grant-listing-admission",
  displayName: "Grant Listing Admission",
  description: "Issues an admission decision for a reviewed listing application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decision: reqStr(),
    decidedAt: reqTs(),
    admissionFee: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionImposeTradeHalt = defineCreateObjectAction({
  objectType: objTradeHalt,
  apiName: "impose-trade-halt",
  displayName: "Impose Trade Halt",
  description: "Creates a trade halt record to suspend trading on a listed security.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    securityCode: reqStr(),
    haltReason: reqStr(),
    haltedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLiftTradeHalt = defineCreateObjectAction({
  objectType: objTradeHalt,
  apiName: "lift-trade-halt",
  displayName: "Lift Trade Halt",
  description: "Deactivates an existing trade halt and resumes trading.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    securityCode: reqStr(),
    haltReason: reqStr(),
    haltedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernancePhase = defineCreateObjectAction({
  objectType: objGovernancePhase,
  apiName: "advance-governance-phase",
  displayName: "Advance Governance Phase",
  description: "Transitions the governance lifecycle to the next phase in the state graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
