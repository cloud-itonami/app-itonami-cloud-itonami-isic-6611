import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantListingAdmission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionFee: {
      displayName: 'AdmissionFee';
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
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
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
    isConditional: {
      displayName: 'IsConditional';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingDate: {
      displayName: 'ListingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Issues an admission decision for a reviewed listing application.
   */
  export interface Params {
    readonly admissionFee: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConditional?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues an admission decision for a reviewed listing application.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantListingAdmission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantListingAdmission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues an admission decision for a reviewed listing application.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} admissionFee
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConditional]
 * @param {ActionParam.PrimitiveType<"timestamp">} [listingDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantListingAdmission extends ActionDefinition<grantListingAdmission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantListingAdmission';
    description: 'Issues an admission decision for a reviewed listing application.';
    displayName: 'Grant Listing Admission';
    modifiedEntities: {
      ListingAdmission: {
        created: true;
        modified: false;
      };
    };
    parameters: grantListingAdmission.ParamsDefinition;
    rid: 'ri.action.grant-listing-admission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-listing-admission';

    signatures: grantListingAdmission.Signatures;
  };
  apiName: 'grantListingAdmission';
  type: 'action';
  unsanitizedApiName: 'grant-listing-admission';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantListingAdmission: grantListingAdmission = {
  apiName: 'grantListingAdmission',
  type: 'action',
  unsanitizedApiName: 'grant-listing-admission',
  osdkMetadata: $osdkMetadata,
};
