import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FiscalNode } from './FiscalNode.js';
import type { MethodNote } from './MethodNote.js';
import type { CharterGate } from './CharterGate.js';
import type { VisualizationManifest } from './VisualizationManifest.js';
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

export namespace FundFlowEdge {
  export type PropertyKeys =
    | 'amountYen'
    | 'createdAt'
    | 'disclosedAt'
    | 'edgeId'
    | 'egressPermitted'
    | 'executionMode'
    | 'fiscalPeriod'
    | 'governanceStatus'
    | 'isVerified'
    | 'manifestId'
    | 'nodeId'
    | 'sourceNodeId'
    | 'targetNodeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly charterGates: CharterGate.ObjectSet;
    readonly manifest: $SingleLinkAccessor<VisualizationManifest>;
    readonly methodNotes: MethodNote.ObjectSet;
    readonly sourceNode: $SingleLinkAccessor<FiscalNode>;
    readonly targetNode: $SingleLinkAccessor<FiscalNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AmountYen'
     */
    readonly amountYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosedAt'
     */
    readonly disclosedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EdgeId'
     */
    readonly edgeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiscalPeriod'
     */
    readonly fiscalPeriod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceNodeId'
     */
    readonly sourceNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetNodeId'
     */
    readonly targetNodeId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FundFlowEdge, FundFlowEdge.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FundFlowEdge.Props = keyof FundFlowEdge.Props,
  > = $Osdk.Instance<FundFlowEdge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FundFlowEdge.Props = keyof FundFlowEdge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FundFlowEdge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FundFlowEdge';
  primaryKeyApiName: 'edgeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FundFlowEdge.ObjectSet;
    props: FundFlowEdge.Props;
    linksType: FundFlowEdge.Links;
    strictProps: FundFlowEdge.StrictProps;
    requiredProps: 'edgeId';
    apiName: 'FundFlowEdge';
    description: 'A disclosed directional edge representing a single fiscal transfer between two fiscal nodes, assembled from source data and never adjudicated.';
    displayName: 'Fund Flow Edge';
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
      charterGates: $ObjectMetadata.Link<CharterGate, true>;
      manifest: $ObjectMetadata.Link<VisualizationManifest, false>;
      methodNotes: $ObjectMetadata.Link<MethodNote, true>;
      sourceNode: $ObjectMetadata.Link<FiscalNode, false>;
      targetNode: $ObjectMetadata.Link<FiscalNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'edgeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AmountYen'
       */
      amountYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosedAt'
       */
      disclosedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeId'
       */
      edgeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiscalPeriod'
       */
      fiscalPeriod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceNodeId'
       */
      sourceNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetNodeId'
       */
      targetNodeId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FundFlowEdge';
    status: 'ACTIVE';
    titleProperty: 'edgeId';
    type: 'object';
    visibility: undefined;
  };
}

export const FundFlowEdge = {
  type: 'object',
  apiName: 'FundFlowEdge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'edgeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FundFlowEdge',
  },
} satisfies FundFlowEdge & { internalDoNotUseMetadata: { rid: string } } as FundFlowEdge;
