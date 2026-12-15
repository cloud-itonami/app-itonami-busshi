import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishObservationArtifact {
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
    publicationChannel: {
      displayName: 'PublicationChannel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationTitle: {
      displayName: 'PublicationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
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
   * Creates a social-publication record from approved Datom entries, governed by the social-publication dependency. Observation-only output.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isObservationOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly publicationChannel?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationTitle: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a social-publication record from approved Datom entries, governed by the social-publication dependency. Observation-only output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishObservationArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishObservationArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a social-publication record from approved Datom entries, governed by the social-publication dependency. Observation-only output.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isObservationOnly
 * @param {ActionParam.PrimitiveType<"string">} [publicationChannel]
 * @param {ActionParam.PrimitiveType<"string">} publicationTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} [reviewStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishObservationArtifact extends ActionDefinition<publishObservationArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishObservationArtifact';
    description: 'Creates a social-publication record from approved Datom entries, governed by the social-publication dependency. Observation-only output.';
    displayName: 'Publish Observation Artifact';
    modifiedEntities: {
      SocialPublicationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishObservationArtifact.ParamsDefinition;
    rid: 'ri.action.publish-observation-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-observation-artifact';

    signatures: publishObservationArtifact.Signatures;
  };
  apiName: 'publishObservationArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-observation-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishObservationArtifact: publishObservationArtifact = {
  apiName: 'publishObservationArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-observation-artifact',
  osdkMetadata: $osdkMetadata,
};
