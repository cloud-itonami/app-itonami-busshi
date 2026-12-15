import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeResilienceAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isObservationOnly: {
      displayName: 'IsObservationOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    riskAxisVersion: {
      displayName: 'RiskAxisVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    routedToResilience: {
      displayName: 'RoutedToResilience';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Derives a multi-generational wellbecoming-risk assessment from linked observations. Observation-only; never produces a forecast.
   */
  export interface Params {
    readonly assessmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isObservationOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly riskAxisVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly routedToResilience?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derives a multi-generational wellbecoming-risk assessment from linked observations. Observation-only; never produces a forecast.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeResilienceAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeResilienceAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derives a multi-generational wellbecoming-risk assessment from linked observations. Observation-only; never produces a forecast.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isObservationOnly
 * @param {ActionParam.PrimitiveType<"string">} [riskAxisVersion]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"boolean">} [routedToResilience]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeResilienceAssessment extends ActionDefinition<computeResilienceAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeResilienceAssessment';
    description: 'Derives a multi-generational wellbecoming-risk assessment from linked observations. Observation-only; never produces a forecast.';
    displayName: 'Compute Resilience Assessment';
    modifiedEntities: {
      ResilienceAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: computeResilienceAssessment.ParamsDefinition;
    rid: 'ri.action.compute-resilience-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-resilience-assessment';

    signatures: computeResilienceAssessment.Signatures;
  };
  apiName: 'computeResilienceAssessment';
  type: 'action';
  unsanitizedApiName: 'compute-resilience-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeResilienceAssessment: computeResilienceAssessment = {
  apiName: 'computeResilienceAssessment',
  type: 'action',
  unsanitizedApiName: 'compute-resilience-assessment',
  osdkMetadata: $osdkMetadata,
};
