import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assembleFundFlows {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountYen: {
      displayName: 'AmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosedAt: {
      displayName: 'DisclosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    edgeId: {
      displayName: 'EdgeId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fiscalPeriod: {
      displayName: 'FiscalPeriod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceNodeId: {
      displayName: 'SourceNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetNodeId: {
      displayName: 'TargetNodeId';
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
   * Trigger the assemble_flows method to produce new fund flow edges from source fiscal data.
   */
  export interface Params {
    readonly amountYen: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly edgeId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalPeriod?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceNodeId: ActionParam.PrimitiveType<'string'>;

    readonly targetNodeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the assemble_flows method to produce new fund flow edges from source fiscal data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assembleFundFlows.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assembleFundFlows.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the assemble_flows method to produce new fund flow edges from source fiscal data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [disclosedAt]
 * @param {ActionParam.PrimitiveType<"string">} edgeId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fiscalPeriod]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} sourceNodeId
 * @param {ActionParam.PrimitiveType<"string">} targetNodeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assembleFundFlows extends ActionDefinition<assembleFundFlows.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assembleFundFlows';
    description: 'Trigger the assemble_flows method to produce new fund flow edges from source fiscal data.';
    displayName: 'Assemble Fund Flows';
    modifiedEntities: {
      FundFlowEdge: {
        created: true;
        modified: false;
      };
    };
    parameters: assembleFundFlows.ParamsDefinition;
    rid: 'ri.action.assemble-fund-flows';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assemble-fund-flows';

    signatures: assembleFundFlows.Signatures;
  };
  apiName: 'assembleFundFlows';
  type: 'action';
  unsanitizedApiName: 'assemble-fund-flows';
  osdkMetadata: typeof $osdkMetadata;
}

export const assembleFundFlows: assembleFundFlows = {
  apiName: 'assembleFundFlows',
  type: 'action',
  unsanitizedApiName: 'assemble-fund-flows',
  osdkMetadata: $osdkMetadata,
};
