import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceIeFlowState {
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
    flowStage: {
      displayName: 'FlowStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowTimestamp: {
      displayName: 'FlowTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    meshComponentId: {
      displayName: 'MeshComponentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelineDepth: {
      displayName: 'PipelineDepth';
      multiplicity: false;
      nullable: true;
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
   * Transitions the information-exchange flow to the next pipeline stage (ingest → analyze → route → publish).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowStage: ActionParam.PrimitiveType<'string'>;

    readonly flowTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isObservationOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly meshComponentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the information-exchange flow to the next pipeline stage (ingest → analyze → route → publish).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceIeFlowState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceIeFlowState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the information-exchange flow to the next pipeline stage (ingest → analyze → route → publish).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowStage
 * @param {ActionParam.PrimitiveType<"timestamp">} flowTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isObservationOnly
 * @param {ActionParam.PrimitiveType<"string">} [meshComponentId]
 * @param {ActionParam.PrimitiveType<"integer">} [pipelineDepth]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceIeFlowState extends ActionDefinition<advanceIeFlowState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceIeFlowState';
    description: 'Transitions the information-exchange flow to the next pipeline stage (ingest → analyze → route → publish).';
    displayName: 'Advance IE Flow State';
    modifiedEntities: {
      IeFlowState: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceIeFlowState.ParamsDefinition;
    rid: 'ri.action.advance-ie-flow-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-ie-flow-state';

    signatures: advanceIeFlowState.Signatures;
  };
  apiName: 'advanceIeFlowState';
  type: 'action';
  unsanitizedApiName: 'advance-ie-flow-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceIeFlowState: advanceIeFlowState = {
  apiName: 'advanceIeFlowState',
  type: 'action',
  unsanitizedApiName: 'advance-ie-flow-state',
  osdkMetadata: $osdkMetadata,
};
