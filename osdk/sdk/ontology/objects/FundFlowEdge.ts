import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FiscalNode } from './FiscalNode.js';
import type { CharterGate } from './CharterGate.js';
import type { FlowNarrative } from './FlowNarrative.js';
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
    | 'canonicalTargetId'
    | 'createdAt'
    | 'currencyCode'
    | 'edgeId'
    | 'egressPermitted'
    | 'executionMode'
    | 'flowAmount'
    | 'flowTimestamp'
    | 'gateId'
    | 'governanceStatus'
    | 'narrativeId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceNodeId'
    | 'targetNodeId'
    | 'updatedAt'
    | 'validatedFlag'
    | 'validationDigest';

  export interface Links {
    readonly governingGate: $SingleLinkAccessor<CharterGate>;
    readonly incomingEdges: FiscalNode.ObjectSet;
    readonly narrativeSource: $SingleLinkAccessor<FlowNarrative>;
    readonly outgoingEdges: FiscalNode.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrencyCode'
     */
    readonly currencyCode: $PropType['string'] | undefined;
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
     *   display name: 'FlowAmount'
     */
    readonly flowAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowTimestamp'
     */
    readonly flowTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NarrativeId'
     */
    readonly narrativeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
     *   display name: 'ValidatedFlag'
     */
    readonly validatedFlag: $PropType['boolean'] | undefined;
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
    description: 'A directed edge representing a disclosed monetary transfer between two fiscal nodes, carrying amount and provenance metadata.';
    displayName: 'Fund Flow Edge';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      governingGate: $ObjectMetadata.Link<CharterGate, false>;
      incomingEdges: $ObjectMetadata.Link<FiscalNode, true>;
      narrativeSource: $ObjectMetadata.Link<FlowNarrative, false>;
      outgoingEdges: $ObjectMetadata.Link<FiscalNode, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'edgeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrencyCode'
       */
      currencyCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FlowAmount'
       */
      flowAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowTimestamp'
       */
      flowTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NarrativeId'
       */
      narrativeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ValidatedFlag'
       */
      validatedFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
