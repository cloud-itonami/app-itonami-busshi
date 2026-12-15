import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCommodityObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    generationDepth: {
      displayName: 'GenerationDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hhiScore: {
      displayName: 'HhiScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isResilienceMapEntry: {
      displayName: 'IsResilienceMapEntry';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationTimestamp: {
      displayName: 'ObservationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    observedRegion: {
      displayName: 'ObservedRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a new bounded, observation-only supply-concentration record for a commodity material. Enforces G1 (never trades) and G2 (resilience map, never target-list).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generationDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hhiScore: ActionParam.PrimitiveType<'double'>;

    readonly isResilienceMapEntry?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly observedRegion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new bounded, observation-only supply-concentration record for a commodity material. Enforces G1 (never trades) and G2 (resilience map, never target-list).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCommodityObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCommodityObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new bounded, observation-only supply-concentration record for a commodity material. Enforces G1 (never trades) and G2 (resilience map, never target-list).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [generationDepth]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hhiScore
 * @param {ActionParam.PrimitiveType<"boolean">} [isResilienceMapEntry]
 * @param {ActionParam.PrimitiveType<"timestamp">} observationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} observedRegion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCommodityObservation extends ActionDefinition<recordCommodityObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCommodityObservation';
    description: 'Creates a new bounded, observation-only supply-concentration record for a commodity material. Enforces G1 (never trades) and G2 (resilience map, never target-list).';
    displayName: 'Record Commodity Observation';
    modifiedEntities: {
      SupplyConcentrationObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCommodityObservation.ParamsDefinition;
    rid: 'ri.action.record-commodity-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-commodity-observation';

    signatures: recordCommodityObservation.Signatures;
  };
  apiName: 'recordCommodityObservation';
  type: 'action';
  unsanitizedApiName: 'record-commodity-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCommodityObservation: recordCommodityObservation = {
  apiName: 'recordCommodityObservation',
  type: 'action',
  unsanitizedApiName: 'record-commodity-observation',
  osdkMetadata: $osdkMetadata,
};
