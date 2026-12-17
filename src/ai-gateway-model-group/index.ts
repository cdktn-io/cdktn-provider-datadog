/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AiGatewayModelGroupConfig extends cdktn.TerraformMetaArguments {
  /**
  * Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group#allow_fast_mode AiGatewayModelGroup#allow_fast_mode}
  */
  readonly allowFastMode?: boolean | cdktn.IResolvable;
  /**
  * RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial. The API stores it in UTC at whole-second precision. It must be in the future when the model group is created; setting a past time on an existing model group expires it immediately. Remove the attribute to make the model group permanent again. Not supported on the default model group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group#expires_at AiGatewayModelGroup#expires_at}
  */
  readonly expiresAt?: string;
  /**
  * Maximum reasoning level permitted for requests that use the group. No group-specific limit applies when unset. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group#max_reasoning_level AiGatewayModelGroup#max_reasoning_level}
  */
  readonly maxReasoningLevel?: string;
  /**
  * IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group#model_ids AiGatewayModelGroup#model_ids}
  */
  readonly modelIds?: number[];
  /**
  * Name of the model group.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group#name AiGatewayModelGroup#name}
  */
  readonly name: string;
  /**
  * IDs of selected providers. A provider selection covers the provider's current and future models.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group#provider_ids AiGatewayModelGroup#provider_ids}
  */
  readonly providerIds?: number[];
  /**
  * Slugs of selected routing rules, such as `coding-route`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group#routing_rule_slugs AiGatewayModelGroup#routing_rule_slugs}
  */
  readonly routingRuleSlugs?: string[];
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group datadog_ai_gateway_model_group}
*/
export class AiGatewayModelGroup extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_ai_gateway_model_group";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AiGatewayModelGroup to import
  * @param importFromId The id of the existing AiGatewayModelGroup that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AiGatewayModelGroup to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_ai_gateway_model_group", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_model_group datadog_ai_gateway_model_group} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AiGatewayModelGroupConfig
  */
  public constructor(scope: Construct, id: string, config: AiGatewayModelGroupConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_ai_gateway_model_group',
      terraformGeneratorMetadata: {
        providerName: 'datadog',
        providerVersion: '4.34.0',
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
    this._allowFastMode = config.allowFastMode;
    this._expiresAt = config.expiresAt;
    this._maxReasoningLevel = config.maxReasoningLevel;
    this._modelIds = config.modelIds;
    this._name = config.name;
    this._providerIds = config.providerIds;
    this._routingRuleSlugs = config.routingRuleSlugs;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // allow_fast_mode - computed: true, optional: true, required: false
  private _allowFastMode?: boolean | cdktn.IResolvable; 
  public get allowFastMode() {
    return this.getBooleanAttribute('allow_fast_mode');
  }
  public set allowFastMode(value: boolean | cdktn.IResolvable) {
    this._allowFastMode = value;
  }
  public resetAllowFastMode() {
    this._allowFastMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowFastModeInput() {
    return this._allowFastMode;
  }

  // expired - computed: true, optional: false, required: false
  public get expired() {
    return this.getBooleanAttribute('expired');
  }

  // expires_at - computed: false, optional: true, required: false
  private _expiresAt?: string; 
  public get expiresAt() {
    return this.getStringAttribute('expires_at');
  }
  public set expiresAt(value: string) {
    this._expiresAt = value;
  }
  public resetExpiresAt() {
    this._expiresAt = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get expiresAtInput() {
    return this._expiresAt;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // max_reasoning_level - computed: false, optional: true, required: false
  private _maxReasoningLevel?: string; 
  public get maxReasoningLevel() {
    return this.getStringAttribute('max_reasoning_level');
  }
  public set maxReasoningLevel(value: string) {
    this._maxReasoningLevel = value;
  }
  public resetMaxReasoningLevel() {
    this._maxReasoningLevel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxReasoningLevelInput() {
    return this._maxReasoningLevel;
  }

  // model_ids - computed: false, optional: true, required: false
  private _modelIds?: number[]; 
  public get modelIds() {
    return cdktn.Token.asNumberList(cdktn.Fn.tolist(this.getNumberListAttribute('model_ids')));
  }
  public set modelIds(value: number[]) {
    this._modelIds = value;
  }
  public resetModelIds() {
    this._modelIds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modelIdsInput() {
    return this._modelIds;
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

  // provider_ids - computed: false, optional: true, required: false
  private _providerIds?: number[]; 
  public get providerIds() {
    return cdktn.Token.asNumberList(cdktn.Fn.tolist(this.getNumberListAttribute('provider_ids')));
  }
  public set providerIds(value: number[]) {
    this._providerIds = value;
  }
  public resetProviderIds() {
    this._providerIds = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get providerIdsInput() {
    return this._providerIds;
  }

  // routing_rule_slugs - computed: false, optional: true, required: false
  private _routingRuleSlugs?: string[]; 
  public get routingRuleSlugs() {
    return cdktn.Fn.tolist(this.getListAttribute('routing_rule_slugs'));
  }
  public set routingRuleSlugs(value: string[]) {
    this._routingRuleSlugs = value;
  }
  public resetRoutingRuleSlugs() {
    this._routingRuleSlugs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get routingRuleSlugsInput() {
    return this._routingRuleSlugs;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      allow_fast_mode: cdktn.booleanToTerraform(this._allowFastMode),
      expires_at: cdktn.stringToTerraform(this._expiresAt),
      max_reasoning_level: cdktn.stringToTerraform(this._maxReasoningLevel),
      model_ids: cdktn.listMapper(cdktn.numberToTerraform, false)(this._modelIds),
      name: cdktn.stringToTerraform(this._name),
      provider_ids: cdktn.listMapper(cdktn.numberToTerraform, false)(this._providerIds),
      routing_rule_slugs: cdktn.listMapper(cdktn.stringToTerraform, false)(this._routingRuleSlugs),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      allow_fast_mode: {
        value: cdktn.booleanToHclTerraform(this._allowFastMode),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      expires_at: {
        value: cdktn.stringToHclTerraform(this._expiresAt),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      max_reasoning_level: {
        value: cdktn.stringToHclTerraform(this._maxReasoningLevel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      model_ids: {
        value: cdktn.listMapperHcl(cdktn.numberToHclTerraform, false)(this._modelIds),
        isBlock: false,
        type: "set",
        storageClassType: "numberList",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      provider_ids: {
        value: cdktn.listMapperHcl(cdktn.numberToHclTerraform, false)(this._providerIds),
        isBlock: false,
        type: "set",
        storageClassType: "numberList",
      },
      routing_rule_slugs: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._routingRuleSlugs),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
