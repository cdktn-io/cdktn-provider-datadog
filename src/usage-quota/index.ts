/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/usage_quota
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface UsageQuotaConfig extends cdktn.TerraformMetaArguments {
  /**
  * Whether the quota blocks usage. Setting false clears pending limits.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/usage_quota#enforced UsageQuota#enforced}
  */
  readonly enforced: boolean | cdktn.IResolvable;
  /**
  * Product-specific namespace. See the [Usage Quotas API documentation](https://docs.datadoghq.com/api/latest/usage-metering/create-or-update-usage-quotas/) for supported namespaces. Changing this value replaces the quota. Must be nonempty and contain no whitespace or slash.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/usage_quota#quota_namespace UsageQuota#quota_namespace}
  */
  readonly quotaNamespace: string;
  /**
  * Namespace-specific scope. See the [Usage Quotas API documentation](https://docs.datadoghq.com/api/latest/usage-metering/create-or-update-usage-quotas/) for supported scopes. Omit for an organization-wide quota. Use `*` as the value for a default scope. Changing the scope replaces the quota. To avoid unplanned replacements, use scope values that consistently identify the same user, role, or team across runs.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/usage_quota#scope UsageQuota#scope}
  */
  readonly scope?: { [key: string]: string };
  /**
  * Usage limit, as a non-negative whole number of usage units. For `ai_credits`, the unit is credits per UTC calendar month. Imported legacy fractional values are preserved in state, but configuration requires a whole number.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/usage_quota#usage_limit UsageQuota#usage_limit}
  */
  readonly usageLimit: number;
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/usage_quota datadog_usage_quota}
*/
export class UsageQuota extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_usage_quota";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a UsageQuota resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the UsageQuota to import
  * @param importFromId The id of the existing UsageQuota that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/usage_quota#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the UsageQuota to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_usage_quota", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/usage_quota datadog_usage_quota} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options UsageQuotaConfig
  */
  public constructor(scope: Construct, id: string, config: UsageQuotaConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_usage_quota',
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
    this._enforced = config.enforced;
    this._quotaNamespace = config.quotaNamespace;
    this._scope = config.scope;
    this._usageLimit = config.usageLimit;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // enforced - computed: false, optional: false, required: true
  private _enforced?: boolean | cdktn.IResolvable; 
  public get enforced() {
    return this.getBooleanAttribute('enforced');
  }
  public set enforced(value: boolean | cdktn.IResolvable) {
    this._enforced = value;
  }
  // Temporarily expose input value. Use with caution.
  public get enforcedInput() {
    return this._enforced;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // org_public_id - computed: true, optional: false, required: false
  public get orgPublicId() {
    return this.getStringAttribute('org_public_id');
  }

  // quota_id - computed: true, optional: false, required: false
  public get quotaId() {
    return this.getStringAttribute('quota_id');
  }

  // quota_namespace - computed: false, optional: false, required: true
  private _quotaNamespace?: string; 
  public get quotaNamespace() {
    return this.getStringAttribute('quota_namespace');
  }
  public set quotaNamespace(value: string) {
    this._quotaNamespace = value;
  }
  // Temporarily expose input value. Use with caution.
  public get quotaNamespaceInput() {
    return this._quotaNamespace;
  }

  // scope - computed: false, optional: true, required: false
  private _scope?: { [key: string]: string }; 
  public get scope() {
    return this.getStringMapAttribute('scope');
  }
  public set scope(value: { [key: string]: string }) {
    this._scope = value;
  }
  public resetScope() {
    this._scope = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scopeInput() {
    return this._scope;
  }

  // usage_limit - computed: false, optional: false, required: true
  private _usageLimit?: number; 
  public get usageLimit() {
    return this.getNumberAttribute('usage_limit');
  }
  public set usageLimit(value: number) {
    this._usageLimit = value;
  }
  // Temporarily expose input value. Use with caution.
  public get usageLimitInput() {
    return this._usageLimit;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      enforced: cdktn.booleanToTerraform(this._enforced),
      quota_namespace: cdktn.stringToTerraform(this._quotaNamespace),
      scope: cdktn.hashMapper(cdktn.stringToTerraform)(this._scope),
      usage_limit: cdktn.numberToTerraform(this._usageLimit),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      enforced: {
        value: cdktn.booleanToHclTerraform(this._enforced),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      quota_namespace: {
        value: cdktn.stringToHclTerraform(this._quotaNamespace),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      scope: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._scope),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      usage_limit: {
        value: cdktn.numberToHclTerraform(this._usageLimit),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
