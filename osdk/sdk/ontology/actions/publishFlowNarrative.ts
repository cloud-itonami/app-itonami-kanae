import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishFlowNarrative {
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    narrativeId: {
      displayName: 'NarrativeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    periodLabel: {
      displayName: 'PeriodLabel';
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
    summaryText: {
      displayName: 'SummaryText';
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
   * Mark a flow narrative as published for public disclosure after all charter gates have passed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly narrativeId: ActionParam.PrimitiveType<'string'>;

    readonly periodLabel: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly summaryText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a flow narrative as published for public disclosure after all charter gates have passed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishFlowNarrative.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishFlowNarrative.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a flow narrative as published for public disclosure after all charter gates have passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} narrativeId
 * @param {ActionParam.PrimitiveType<"string">} periodLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} summaryText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishFlowNarrative extends ActionDefinition<publishFlowNarrative.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishFlowNarrative';
    description: 'Mark a flow narrative as published for public disclosure after all charter gates have passed.';
    displayName: 'Publish Flow Narrative';
    modifiedEntities: {
      FlowNarrative: {
        created: true;
        modified: false;
      };
    };
    parameters: publishFlowNarrative.ParamsDefinition;
    rid: 'ri.action.publish-flow-narrative';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-flow-narrative';

    signatures: publishFlowNarrative.Signatures;
  };
  apiName: 'publishFlowNarrative';
  type: 'action';
  unsanitizedApiName: 'publish-flow-narrative';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishFlowNarrative: publishFlowNarrative = {
  apiName: 'publishFlowNarrative',
  type: 'action',
  unsanitizedApiName: 'publish-flow-narrative',
  osdkMetadata: $osdkMetadata,
};
