import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRolloutPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activated: {
      displayName: 'Activated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    activationTimestamp: {
      displayName: 'ActivationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    phaseDescription: {
      displayName: 'PhaseDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseNumber: {
      displayName: 'PhaseNumber';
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
   * Transition the staged rollout to the next phase (0→1→2→3), progressively enabling operations from read-only through full production-record logging and scheduling.
   */
  export interface Params {
    readonly activated: ActionParam.PrimitiveType<'boolean'>;

    readonly activationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseDescription: ActionParam.PrimitiveType<'string'>;

    readonly phaseNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition the staged rollout to the next phase (0→1→2→3), progressively enabling operations from read-only through full production-record logging and scheduling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRolloutPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRolloutPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition the staged rollout to the next phase (0→1→2→3), progressively enabling operations from read-only through full production-record logging and scheduling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} activated
 * @param {ActionParam.PrimitiveType<"timestamp">} [activationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} phaseDescription
 * @param {ActionParam.PrimitiveType<"integer">} phaseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRolloutPhase extends ActionDefinition<activateRolloutPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRolloutPhase';
    description: 'Transition the staged rollout to the next phase (0→1→2→3), progressively enabling operations from read-only through full production-record logging and scheduling.';
    displayName: 'Activate Rollout Phase';
    modifiedEntities: {
      RolloutPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRolloutPhase.ParamsDefinition;
    rid: 'ri.action.activate-rollout-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-rollout-phase';

    signatures: activateRolloutPhase.Signatures;
  };
  apiName: 'activateRolloutPhase';
  type: 'action';
  unsanitizedApiName: 'activate-rollout-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRolloutPhase: activateRolloutPhase = {
  apiName: 'activateRolloutPhase',
  type: 'action',
  unsanitizedApiName: 'activate-rollout-phase',
  osdkMetadata: $osdkMetadata,
};
