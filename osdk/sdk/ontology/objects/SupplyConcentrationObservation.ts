import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CommodityMaterial } from './CommodityMaterial.js';
import type { ResilienceAssessment } from './ResilienceAssessment.js';
import type { IeFlowState } from './IeFlowState.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SupplyConcentrationObservation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'generationDepth'
    | 'governanceStatus'
    | 'hhiScore'
    | 'isResilienceMapEntry'
    | 'observationTimestamp'
    | 'observedRegion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly commodity: $SingleLinkAccessor<CommodityMaterial>;
    readonly flowState: $SingleLinkAccessor<IeFlowState>;
    readonly informedAssessments: ResilienceAssessment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GenerationDepth'
     */
    readonly generationDepth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HhiScore'
     */
    readonly hhiScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResilienceMapEntry'
     */
    readonly isResilienceMapEntry: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationTimestamp'
     */
    readonly observationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedRegion'
     */
    readonly observedRegion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    SupplyConcentrationObservation,
    SupplyConcentrationObservation.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyConcentrationObservation.Props = keyof SupplyConcentrationObservation.Props,
  > = $Osdk.Instance<SupplyConcentrationObservation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyConcentrationObservation.Props = keyof SupplyConcentrationObservation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplyConcentrationObservation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplyConcentrationObservation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplyConcentrationObservation.ObjectSet;
    props: SupplyConcentrationObservation.Props;
    linksType: SupplyConcentrationObservation.Links;
    strictProps: SupplyConcentrationObservation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SupplyConcentrationObservation';
    description: 'A bounded, observation-only record of supply concentration metrics for a commodity material, never a trade signal or target-list entry.';
    displayName: 'Supply Concentration Observation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      commodity: $ObjectMetadata.Link<CommodityMaterial, false>;
      flowState: $ObjectMetadata.Link<IeFlowState, false>;
      informedAssessments: $ObjectMetadata.Link<ResilienceAssessment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GenerationDepth'
       */
      generationDepth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HhiScore'
       */
      hhiScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResilienceMapEntry'
       */
      isResilienceMapEntry: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationTimestamp'
       */
      observationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedRegion'
       */
      observedRegion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SupplyConcentrationObservation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplyConcentrationObservation = {
  type: 'object',
  apiName: 'SupplyConcentrationObservation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplyConcentrationObservation',
  },
} satisfies SupplyConcentrationObservation & {
  internalDoNotUseMetadata: { rid: string };
} as SupplyConcentrationObservation;
