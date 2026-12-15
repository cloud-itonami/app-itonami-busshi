import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitKotobaDatom {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomAttribute: {
      displayName: 'DatomAttribute';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomTimestamp: {
      displayName: 'DatomTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomValue: {
      displayName: 'DatomValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAggregate: {
      displayName: 'IsAggregate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceComponent: {
      displayName: 'SourceComponent';
      multiplicity: false;
      nullable: true;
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
   * Appends a new Datom fact to the kotoba log, mirroring an assertion about a commodity or observation into the Datomic/Datalog store.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomAttribute: ActionParam.PrimitiveType<'string'>;

    readonly datomTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAggregate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceComponent?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new Datom fact to the kotoba log, mirroring an assertion about a commodity or observation into the Datomic/Datalog store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitKotobaDatom.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitKotobaDatom.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new Datom fact to the kotoba log, mirroring an assertion about a commodity or observation into the Datomic/Datalog store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomAttribute
 * @param {ActionParam.PrimitiveType<"timestamp">} datomTimestamp
 * @param {ActionParam.PrimitiveType<"string">} datomValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAggregate]
 * @param {ActionParam.PrimitiveType<"string">} [sourceComponent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitKotobaDatom extends ActionDefinition<emitKotobaDatom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitKotobaDatom';
    description: 'Appends a new Datom fact to the kotoba log, mirroring an assertion about a commodity or observation into the Datomic/Datalog store.';
    displayName: 'Emit Kotoba Datom';
    modifiedEntities: {
      KotobaDatomEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: emitKotobaDatom.ParamsDefinition;
    rid: 'ri.action.emit-kotoba-datom';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-kotoba-datom';

    signatures: emitKotobaDatom.Signatures;
  };
  apiName: 'emitKotobaDatom';
  type: 'action';
  unsanitizedApiName: 'emit-kotoba-datom';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitKotobaDatom: emitKotobaDatom = {
  apiName: 'emitKotobaDatom',
  type: 'action',
  unsanitizedApiName: 'emit-kotoba-datom',
  osdkMetadata: $osdkMetadata,
};
