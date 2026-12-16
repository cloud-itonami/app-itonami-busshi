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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    concentrationTrend: {
      displayName: 'ConcentrationTrend';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hhiScore: {
      displayName: 'HhiScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isObservationOnly: {
      displayName: 'IsObservationOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    topSupplierCount: {
      displayName: 'TopSupplierCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records a new supply concentration observation for a commodity material, enforcing observation-only constitutional constraints (G1).
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly concentrationTrend: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hhiScore: ActionParam.PrimitiveType<'double'>;

    readonly isObservationOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly topSupplierCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new supply concentration observation for a commodity material, enforcing observation-only constitutional constraints (G1).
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
 * Records a new supply concentration observation for a commodity material, enforcing observation-only constitutional constraints (G1).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} concentrationTrend
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hhiScore
 * @param {ActionParam.PrimitiveType<"boolean">} [isObservationOnly]
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} topSupplierCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCommodityObservation extends ActionDefinition<recordCommodityObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCommodityObservation';
    description: 'Records a new supply concentration observation for a commodity material, enforcing observation-only constitutional constraints (G1).';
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
