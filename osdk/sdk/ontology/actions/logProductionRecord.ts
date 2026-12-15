import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalGated: {
      displayName: 'ApprovalGated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    sessionDate: {
      displayName: 'SessionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    studioFacility: {
      displayName: 'StudioFacility';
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
   * Record a production session entry, gated by approval and only permitted when the active rollout phase is Phase 1 or above.
   */
  export interface Params {
    readonly approvalGated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sessionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly studioFacility: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a production session entry, gated by approval and only permitted when the active rollout phase is Phase 1 or above.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a production session entry, gated by approval and only permitted when the active rollout phase is Phase 1 or above.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approvalGated]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionDate
 * @param {ActionParam.PrimitiveType<"string">} studioFacility
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logProductionRecord extends ActionDefinition<logProductionRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionRecord';
    description: 'Record a production session entry, gated by approval and only permitted when the active rollout phase is Phase 1 or above.';
    displayName: 'Log Production Record';
    modifiedEntities: {
      ProductionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionRecord.ParamsDefinition;
    rid: 'ri.action.log-production-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-record';

    signatures: logProductionRecord.Signatures;
  };
  apiName: 'logProductionRecord';
  type: 'action';
  unsanitizedApiName: 'log-production-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionRecord: logProductionRecord = {
  apiName: 'logProductionRecord',
  type: 'action',
  unsanitizedApiName: 'log-production-record',
  osdkMetadata: $osdkMetadata,
};
