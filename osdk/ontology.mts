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

export const objCommodityMaterial = defineObject({
  apiName: "CommodityMaterial",
  displayName: "Commodity Material",
  pluralDisplayName: "Commodity Materials",
  description: "A tracked commodity or raw material (gold, silver, rare metals, energy, agricultural softs) keyed on material identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    materialCategory: str(),
    isicCode: str(),
    observationCount: int(),
    lastObservedAt: ts(),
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

export const objSupplyConcentrationObservation = defineObject({
  apiName: "SupplyConcentrationObservation",
  displayName: "Supply Concentration Observation",
  pluralDisplayName: "Supply Concentration Observations",
  description: "A bounded, observation-only record of supply concentration metrics for a commodity material — never a trade signal or target-list entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hhiScore: dbl(),
    topSupplierCount: int(),
    concentrationTrend: str(),
    observedAt: ts(),
    isObservationOnly: bool(),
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

export const objResilienceAssessment = defineObject({
  apiName: "ResilienceAssessment",
  displayName: "Resilience Assessment",
  pluralDisplayName: "Resilience Assessments",
  description: "A multi-generational (子・孫) wellbecoming risk assessment derived from supply concentration observations — a resilience map, never a target-list.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resilienceScore: dbl(),
    generationDepth: int(),
    riskAxis: str(),
    assessmentTimestamp: ts(),
    isDeMonopolizationMap: bool(),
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

export const objKotobaDatomEntry = defineObject({
  apiName: "KotobaDatomEntry",
  displayName: "Kotoba Datom Entry",
  pluralDisplayName: "Kotoba Datom Entrys",
  description: "A single Datom log entry emitted into the Kotoba mesh for cross-actor resilience routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomAttribute: str(),
    datomValue: str(),
    emittedAt: ts(),
    meshTopic: str(),
    isRoutedToResilience: bool(),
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

export const objIeFlowState = defineObject({
  apiName: "IeFlowState",
  displayName: "IE Flow State",
  pluralDisplayName: "IE Flow States",
  description: "State machine tracking the information-exchange flow lifecycle for busshi observation pipelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentState: str(),
    previousState: str(),
    transitionCount: int(),
    lastTransitionAt: ts(),
    isFlowActive: bool(),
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

export const objSocialPublicationRecord = defineObject({
  apiName: "SocialPublicationRecord",
  displayName: "Social Publication Record",
  pluralDisplayName: "Social Publication Records",
  description: "A record of aggregate resilience observations published through the social-publication pipeline for public-operations transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTitle: str(),
    publicationBody: str(),
    publishedAt: ts(),
    isAggregateOnly: bool(),
    reviewStatus: str(),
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

export const linkMaterialObservations = defineLink({
  apiName: "materialObservations",
  one: {
    object: objCommodityMaterial,
    metadata: {
      apiName: "materialRecord",
      displayName: "materialRecord",
      pluralDisplayName: "materialRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyConcentrationObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationAssessment = defineLink({
  apiName: "observationAssessment",
  one: {
    object: objSupplyConcentrationObservation,
    metadata: {
      apiName: "sourceObservation",
      displayName: "sourceObservation",
      pluralDisplayName: "sourceObservation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentDatomEmission = defineLink({
  apiName: "assessmentDatomEmission",
  one: {
    object: objResilienceAssessment,
    metadata: {
      apiName: "sourceAssessment",
      displayName: "sourceAssessment",
      pluralDisplayName: "sourceAssessment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatomEntry,
    metadata: {
      apiName: "datomEntries",
      displayName: "datomEntries",
      pluralDisplayName: "datomEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlowStateObservations = defineLink({
  apiName: "flowStateObservations",
  one: {
    object: objIeFlowState,
    metadata: {
      apiName: "flowState",
      displayName: "flowState",
      pluralDisplayName: "flowState",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyConcentrationObservation,
    metadata: {
      apiName: "observationsRef4",
      displayName: "observationsRef4",
      pluralDisplayName: "observationsRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentPublication = defineLink({
  apiName: "assessmentPublication",
  one: {
    object: objResilienceAssessment,
    metadata: {
      apiName: "sourceAssessmentViaAssessmentPublication",
      displayName: "sourceAssessmentViaAssessmentPublication",
      pluralDisplayName: "sourceAssessmentViaAssessmentPublication",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPublicationRecord,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "busshiCommodityObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "busshiCommodityObservatoryGovernedRecords",
      displayName: "busshiCommodityObservatoryGovernedRecords",
      pluralDisplayName: "busshiCommodityObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommodityMaterial,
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
  apiName: "busshiCommodityObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "busshiCommodityObservatoryDomainItems",
      displayName: "busshiCommodityObservatoryDomainItems",
      pluralDisplayName: "busshiCommodityObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommodityMaterial,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordCommodityObservation = defineCreateObjectAction({
  objectType: objSupplyConcentrationObservation,
  apiName: "record-commodity-observation",
  displayName: "Record Commodity Observation",
  description: "Records a new supply concentration observation for a commodity material, enforcing observation-only constitutional constraints (G1).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hhiScore: reqDbl(),
    topSupplierCount: reqInt(),
    concentrationTrend: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeResilienceAssessment = defineCreateObjectAction({
  objectType: objResilienceAssessment,
  apiName: "compute-resilience-assessment",
  displayName: "Compute Resilience Assessment",
  description: "Computes a multi-generational resilience assessment from linked supply concentration observations, producing a de-monopolization map (G2).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resilienceScore: reqDbl(),
    generationDepth: reqInt(),
    riskAxis: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitKotobaDatom = defineCreateObjectAction({
  objectType: objKotobaDatomEntry,
  apiName: "emit-kotoba-datom",
  displayName: "Emit Kotoba Datom",
  description: "Emits a Datom entry into the Kotoba mesh log for cross-actor resilience routing via the KSE topic.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomAttribute: reqStr(),
    datomValue: reqStr(),
    emittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceIeFlowState = defineCreateObjectAction({
  objectType: objIeFlowState,
  apiName: "advance-ie-flow-state",
  displayName: "Advance IE Flow State",
  description: "Transitions the information-exchange flow state machine to the next valid state in the observation pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentState: reqStr(),
    previousState: reqStr(),
    transitionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishObservationArtifact = defineCreateObjectAction({
  objectType: objSocialPublicationRecord,
  apiName: "publish-observation-artifact",
  displayName: "Publish Observation Artifact",
  description: "Publishes an aggregate resilience observation artifact through the social-publication pipeline, enforcing aggregate-only posture (G5).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationTitle: reqStr(),
    publicationBody: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
