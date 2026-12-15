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
  description: "Common governed interface for cloud-itonami/app-itonami-busshi under ADR-2608130100 and ADR-0093.",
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

export const objCommodityMaterial = defineObject({
  apiName: "CommodityMaterial",
  displayName: "Commodity Material (物資)",
  pluralDisplayName: "Commodity Material (物資)s",
  description: "A canonical commodity or raw-materials entity keyed on the material, classified by commodity class (precious-metal, rare-metal, energy, agricultural-softs).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    materialRomaji: str(),
    commodityClass: str(),
    isRepresentative: bool(),
    lastObservedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyConcentrationObservation = defineObject({
  apiName: "SupplyConcentrationObservation",
  displayName: "Supply Concentration Observation",
  pluralDisplayName: "Supply Concentration Observations",
  description: "A bounded, observation-only record of supply concentration metrics for a commodity material, never a trade signal or target-list entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hhiScore: dbl(),
    observedRegion: str(),
    observationTimestamp: ts(),
    isResilienceMapEntry: bool(),
    generationDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceAssessment = defineObject({
  apiName: "ResilienceAssessment",
  displayName: "Resilience Assessment (強靭性評価)",
  pluralDisplayName: "Resilience Assessment (強靭性評価)s",
  description: "A wellbecoming-risk assessment across generations, routed to the resilience plane; observation-only, never a forecast.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskScore: dbl(),
    assessmentTimestamp: ts(),
    isObservationOnly: bool(),
    riskAxisVersion: str(),
    routedToResilience: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatomEntry = defineObject({
  apiName: "KotobaDatomEntry",
  displayName: "Kotoba Datom Entry",
  pluralDisplayName: "Kotoba Datom Entrys",
  description: "A single Datom fact in the kotoba log, representing an assertion about a commodity or observation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomAttribute: str(),
    datomValue: str(),
    datomTimestamp: ts(),
    isAggregate: bool(),
    sourceComponent: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublicationRecord = defineObject({
  apiName: "SocialPublicationRecord",
  displayName: "Social Publication Record (社会公開記録)",
  pluralDisplayName: "Social Publication Record (社会公開記録)s",
  description: "A published social-publication artifact derived from busshi observations, governed by the social-publication dependency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTitle: str(),
    publishedAt: ts(),
    isObservationOnly: bool(),
    publicationChannel: str(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIeFlowState = defineObject({
  apiName: "IeFlowState",
  displayName: "IE Flow State (情報流状態)",
  pluralDisplayName: "IE Flow State (情報流状態)s",
  description: "The state of an information-exchange flow within the busshi observatory, tracking observation pipeline progression.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowStage: str(),
    flowTimestamp: ts(),
    isObservationOnly: bool(),
    pipelineDepth: int(),
    meshComponentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCommodityHasObservation = defineLink({
  apiName: "commodityHasObservation",
  one: {
    object: objCommodityMaterial,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyConcentrationObservation,
    metadata: {
      apiName: "commodity",
      displayName: "commodity",
      pluralDisplayName: "commodity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationInformsAssessment = defineLink({
  apiName: "observationInformsAssessment",
  one: {
    object: objSupplyConcentrationObservation,
    metadata: {
      apiName: "informedAssessments",
      displayName: "informedAssessments",
      pluralDisplayName: "informedAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceAssessment,
    metadata: {
      apiName: "sourceObservation",
      displayName: "sourceObservation",
      pluralDisplayName: "sourceObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentRecordedAsDatom = defineLink({
  apiName: "assessmentRecordedAsDatom",
  one: {
    object: objResilienceAssessment,
    metadata: {
      apiName: "datomEntries",
      displayName: "datomEntries",
      pluralDisplayName: "datomEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatomEntry,
    metadata: {
      apiName: "sourceAssessment",
      displayName: "sourceAssessment",
      pluralDisplayName: "sourceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDatomFeedsPublication = defineLink({
  apiName: "datomFeedsPublication",
  one: {
    object: objKotobaDatomEntry,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPublicationRecord,
    metadata: {
      apiName: "sourceDatom",
      displayName: "sourceDatom",
      pluralDisplayName: "sourceDatom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlowTracksObservation = defineLink({
  apiName: "flowTracksObservation",
  one: {
    object: objIeFlowState,
    metadata: {
      apiName: "trackedObservations",
      displayName: "trackedObservations",
      pluralDisplayName: "trackedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyConcentrationObservation,
    metadata: {
      apiName: "flowState",
      displayName: "flowState",
      pluralDisplayName: "flowState",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordCommodityObservation = defineCreateObjectAction({
  objectType: objSupplyConcentrationObservation,
  apiName: "record-commodity-observation",
  displayName: "Record Commodity Observation",
  description: "Creates a new bounded, observation-only supply-concentration record for a commodity material. Enforces G1 (never trades) and G2 (resilience map, never target-list).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hhiScore: reqDbl(),
    observedRegion: reqStr(),
    observationTimestamp: reqTs(),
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
  description: "Derives a multi-generational wellbecoming-risk assessment from linked observations. Observation-only; never produces a forecast.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskScore: reqDbl(),
    assessmentTimestamp: reqTs(),
    isObservationOnly: reqBool(),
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
  description: "Appends a new Datom fact to the kotoba log, mirroring an assertion about a commodity or observation into the Datomic/Datalog store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomAttribute: reqStr(),
    datomValue: reqStr(),
    datomTimestamp: reqTs(),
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
  description: "Creates a social-publication record from approved Datom entries, governed by the social-publication dependency. Observation-only output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationTitle: reqStr(),
    publishedAt: reqTs(),
    isObservationOnly: reqBool(),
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
  description: "Transitions the information-exchange flow to the next pipeline stage (ingest → analyze → route → publish).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowStage: reqStr(),
    flowTimestamp: reqTs(),
    isObservationOnly: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
