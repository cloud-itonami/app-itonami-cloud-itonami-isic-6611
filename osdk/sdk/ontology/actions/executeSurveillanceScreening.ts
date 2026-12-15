import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSurveillanceScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyCount: {
      displayName: 'AnomalyCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isFlagged: {
      displayName: 'IsFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    screenedAt: {
      displayName: 'ScreenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningType: {
      displayName: 'ScreeningType';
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
   * Runs an automated compliance screening against a listing application and records results.
   */
  export interface Params {
    readonly anomalyCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly screenedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs an automated compliance screening against a listing application and records results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSurveillanceScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSurveillanceScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs an automated compliance screening against a listing application and records results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [anomalyCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagged]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} screenedAt
 * @param {ActionParam.PrimitiveType<"string">} screeningType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSurveillanceScreening extends ActionDefinition<executeSurveillanceScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSurveillanceScreening';
    description: 'Runs an automated compliance screening against a listing application and records results.';
    displayName: 'Execute Surveillance Screening';
    modifiedEntities: {
      SurveillanceScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSurveillanceScreening.ParamsDefinition;
    rid: 'ri.action.execute-surveillance-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-surveillance-screening';

    signatures: executeSurveillanceScreening.Signatures;
  };
  apiName: 'executeSurveillanceScreening';
  type: 'action';
  unsanitizedApiName: 'execute-surveillance-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSurveillanceScreening: executeSurveillanceScreening = {
  apiName: 'executeSurveillanceScreening',
  type: 'action',
  unsanitizedApiName: 'execute-surveillance-screening',
  osdkMetadata: $osdkMetadata,
};
