/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface FeatureFlagEnvironmentConfig extends cdktn.TerraformMetaArguments {
  /**
  * Indicates whether this is a production environment. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#is_production FeatureFlagEnvironment#is_production}
  */
  readonly isProduction?: boolean | cdktn.IResolvable;
  /**
  * The name of the environment.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#name FeatureFlagEnvironment#name}
  */
  readonly name: string;
  /**
  * Indicates whether feature flag evaluation events include original targeting identifiers and full evaluation context.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#observe_full_evaluation_data FeatureFlagEnvironment#observe_full_evaluation_data}
  */
  readonly observeFullEvaluationData?: boolean | cdktn.IResolvable;
  /**
  * List of queries to define the environment scope.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#queries FeatureFlagEnvironment#queries}
  */
  readonly queries: string[];
  /**
  * Indicates whether feature flag changes require approval in this environment. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#require_feature_flag_approval FeatureFlagEnvironment#require_feature_flag_approval}
  */
  readonly requireFeatureFlagApproval?: boolean | cdktn.IResolvable;
  /**
  * The associated Custom OIDC provider ID, or `null` when no provider is associated. Disabled environments may retain a provider association.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#subject_authorization_oidc_provider_id FeatureFlagEnvironment#subject_authorization_oidc_provider_id}
  */
  readonly subjectAuthorizationOidcProviderId?: string;
  /**
  * Whether assignment requests for this environment require subject authorization. Allowed values are `disabled` and `enabled`. Enabling requires a provider ID formatted as a nonzero UUID. If omitted on create, defaults to `disabled`. If omitted on update, the stored state is preserved. `null` is not accepted. This setting applies only to the current Datadog site and is not copied to other sites. Before you enable it, configure an eligible Custom OIDC provider in the same organization and site, and verify that the provider's keys are published. Assignment requests fail when the required verification configuration is unavailable. Valid values are `disabled`, `enabled`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#subject_authorization_state FeatureFlagEnvironment#subject_authorization_state}
  */
  readonly subjectAuthorizationState?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment datadog_feature_flag_environment}
*/
export class FeatureFlagEnvironment extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_feature_flag_environment";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a FeatureFlagEnvironment resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the FeatureFlagEnvironment to import
  * @param importFromId The id of the existing FeatureFlagEnvironment that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the FeatureFlagEnvironment to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_feature_flag_environment", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment datadog_feature_flag_environment} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options FeatureFlagEnvironmentConfig
  */
  public constructor(scope: Construct, id: string, config: FeatureFlagEnvironmentConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_feature_flag_environment',
      terraformGeneratorMetadata: {
        providerName: 'datadog',
        providerVersion: '4.35.0',
        providerVersionConstraint: '~> 4.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._isProduction = config.isProduction;
    this._name = config.name;
    this._observeFullEvaluationData = config.observeFullEvaluationData;
    this._queries = config.queries;
    this._requireFeatureFlagApproval = config.requireFeatureFlagApproval;
    this._subjectAuthorizationOidcProviderId = config.subjectAuthorizationOidcProviderId;
    this._subjectAuthorizationState = config.subjectAuthorizationState;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // is_production - computed: true, optional: true, required: false
  private _isProduction?: boolean | cdktn.IResolvable; 
  public get isProduction() {
    return this.getBooleanAttribute('is_production');
  }
  public set isProduction(value: boolean | cdktn.IResolvable) {
    this._isProduction = value;
  }
  public resetIsProduction() {
    this._isProduction = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get isProductionInput() {
    return this._isProduction;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // observe_full_evaluation_data - computed: true, optional: true, required: false
  private _observeFullEvaluationData?: boolean | cdktn.IResolvable; 
  public get observeFullEvaluationData() {
    return this.getBooleanAttribute('observe_full_evaluation_data');
  }
  public set observeFullEvaluationData(value: boolean | cdktn.IResolvable) {
    this._observeFullEvaluationData = value;
  }
  public resetObserveFullEvaluationData() {
    this._observeFullEvaluationData = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get observeFullEvaluationDataInput() {
    return this._observeFullEvaluationData;
  }

  // queries - computed: false, optional: false, required: true
  private _queries?: string[]; 
  public get queries() {
    return this.getListAttribute('queries');
  }
  public set queries(value: string[]) {
    this._queries = value;
  }
  // Temporarily expose input value. Use with caution.
  public get queriesInput() {
    return this._queries;
  }

  // require_feature_flag_approval - computed: true, optional: true, required: false
  private _requireFeatureFlagApproval?: boolean | cdktn.IResolvable; 
  public get requireFeatureFlagApproval() {
    return this.getBooleanAttribute('require_feature_flag_approval');
  }
  public set requireFeatureFlagApproval(value: boolean | cdktn.IResolvable) {
    this._requireFeatureFlagApproval = value;
  }
  public resetRequireFeatureFlagApproval() {
    this._requireFeatureFlagApproval = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requireFeatureFlagApprovalInput() {
    return this._requireFeatureFlagApproval;
  }

  // subject_authorization_oidc_provider_id - computed: false, optional: true, required: false
  private _subjectAuthorizationOidcProviderId?: string; 
  public get subjectAuthorizationOidcProviderId() {
    return this.getStringAttribute('subject_authorization_oidc_provider_id');
  }
  public set subjectAuthorizationOidcProviderId(value: string) {
    this._subjectAuthorizationOidcProviderId = value;
  }
  public resetSubjectAuthorizationOidcProviderId() {
    this._subjectAuthorizationOidcProviderId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectAuthorizationOidcProviderIdInput() {
    return this._subjectAuthorizationOidcProviderId;
  }

  // subject_authorization_state - computed: true, optional: true, required: false
  private _subjectAuthorizationState?: string; 
  public get subjectAuthorizationState() {
    return this.getStringAttribute('subject_authorization_state');
  }
  public set subjectAuthorizationState(value: string) {
    this._subjectAuthorizationState = value;
  }
  public resetSubjectAuthorizationState() {
    this._subjectAuthorizationState = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subjectAuthorizationStateInput() {
    return this._subjectAuthorizationState;
  }

  // terraform_managed - computed: true, optional: false, required: false
  public get terraformManaged() {
    return this.getBooleanAttribute('terraform_managed');
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      is_production: cdktn.booleanToTerraform(this._isProduction),
      name: cdktn.stringToTerraform(this._name),
      observe_full_evaluation_data: cdktn.booleanToTerraform(this._observeFullEvaluationData),
      queries: cdktn.listMapper(cdktn.stringToTerraform, false)(this._queries),
      require_feature_flag_approval: cdktn.booleanToTerraform(this._requireFeatureFlagApproval),
      subject_authorization_oidc_provider_id: cdktn.stringToTerraform(this._subjectAuthorizationOidcProviderId),
      subject_authorization_state: cdktn.stringToTerraform(this._subjectAuthorizationState),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      is_production: {
        value: cdktn.booleanToHclTerraform(this._isProduction),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      observe_full_evaluation_data: {
        value: cdktn.booleanToHclTerraform(this._observeFullEvaluationData),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      queries: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._queries),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      require_feature_flag_approval: {
        value: cdktn.booleanToHclTerraform(this._requireFeatureFlagApproval),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      subject_authorization_oidc_provider_id: {
        value: cdktn.stringToHclTerraform(this._subjectAuthorizationOidcProviderId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      subject_authorization_state: {
        value: cdktn.stringToHclTerraform(this._subjectAuthorizationState),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
