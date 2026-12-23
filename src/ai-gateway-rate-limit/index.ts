/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AiGatewayRateLimitConfig extends cdktn.TerraformMetaArguments {
  /**
  * Whether the rate limit is active. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#enabled AiGatewayRateLimit#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Maximum input tokens per rolling minute. Value must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#input_tokens_per_minute AiGatewayRateLimit#input_tokens_per_minute}
  */
  readonly inputTokensPerMinute?: number;
  /**
  * Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`). Defaults to the server's default when unset. Valid values are `ALERT`, `ENFORCE`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#mode AiGatewayRateLimit#mode}
  */
  readonly mode?: string;
  /**
  * Name of the rate limit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#name AiGatewayRateLimit#name}
  */
  readonly name: string;
  /**
  * Maximum output tokens per rolling minute. Value must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#output_tokens_per_minute AiGatewayRateLimit#output_tokens_per_minute}
  */
  readonly outputTokensPerMinute?: number;
  /**
  * Maximum requests per rolling minute. At least one of `requests_per_minute`, `input_tokens_per_minute`, and `output_tokens_per_minute` is required. Value must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#requests_per_minute AiGatewayRateLimit#requests_per_minute}
  */
  readonly requestsPerMinute?: number;
  /**
  * Scope tags, such as `provider`, `model`, or `ml_app`. A request counts toward the limit when it has all of these tags. Keys must be lowercase.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#tags AiGatewayRateLimit#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#team_id AiGatewayRateLimit#team_id}
  */
  readonly teamId?: string;
  /**
  * UUID of a Datadog user. When set, only requests attributed to this user count toward the limit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#user_id AiGatewayRateLimit#user_id}
  */
  readonly userId?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit datadog_ai_gateway_rate_limit}
*/
export class AiGatewayRateLimit extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_ai_gateway_rate_limit";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AiGatewayRateLimit resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AiGatewayRateLimit to import
  * @param importFromId The id of the existing AiGatewayRateLimit that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AiGatewayRateLimit to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_ai_gateway_rate_limit", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit datadog_ai_gateway_rate_limit} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AiGatewayRateLimitConfig
  */
  public constructor(scope: Construct, id: string, config: AiGatewayRateLimitConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_ai_gateway_rate_limit',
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
    this._enabled = config.enabled;
    this._inputTokensPerMinute = config.inputTokensPerMinute;
    this._mode = config.mode;
    this._name = config.name;
    this._outputTokensPerMinute = config.outputTokensPerMinute;
    this._requestsPerMinute = config.requestsPerMinute;
    this._tags = config.tags;
    this._teamId = config.teamId;
    this._userId = config.userId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // enabled - computed: true, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // input_tokens_per_minute - computed: false, optional: true, required: false
  private _inputTokensPerMinute?: number; 
  public get inputTokensPerMinute() {
    return this.getNumberAttribute('input_tokens_per_minute');
  }
  public set inputTokensPerMinute(value: number) {
    this._inputTokensPerMinute = value;
  }
  public resetInputTokensPerMinute() {
    this._inputTokensPerMinute = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get inputTokensPerMinuteInput() {
    return this._inputTokensPerMinute;
  }

  // mode - computed: true, optional: true, required: false
  private _mode?: string; 
  public get mode() {
    return this.getStringAttribute('mode');
  }
  public set mode(value: string) {
    this._mode = value;
  }
  public resetMode() {
    this._mode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modeInput() {
    return this._mode;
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

  // output_tokens_per_minute - computed: false, optional: true, required: false
  private _outputTokensPerMinute?: number; 
  public get outputTokensPerMinute() {
    return this.getNumberAttribute('output_tokens_per_minute');
  }
  public set outputTokensPerMinute(value: number) {
    this._outputTokensPerMinute = value;
  }
  public resetOutputTokensPerMinute() {
    this._outputTokensPerMinute = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get outputTokensPerMinuteInput() {
    return this._outputTokensPerMinute;
  }

  // requests_per_minute - computed: false, optional: true, required: false
  private _requestsPerMinute?: number; 
  public get requestsPerMinute() {
    return this.getNumberAttribute('requests_per_minute');
  }
  public set requestsPerMinute(value: number) {
    this._requestsPerMinute = value;
  }
  public resetRequestsPerMinute() {
    this._requestsPerMinute = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestsPerMinuteInput() {
    return this._requestsPerMinute;
  }

  // tags - computed: false, optional: true, required: false
  private _tags?: { [key: string]: string }; 
  public get tags() {
    return this.getStringMapAttribute('tags');
  }
  public set tags(value: { [key: string]: string }) {
    this._tags = value;
  }
  public resetTags() {
    this._tags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tagsInput() {
    return this._tags;
  }

  // team_id - computed: false, optional: true, required: false
  private _teamId?: string; 
  public get teamId() {
    return this.getStringAttribute('team_id');
  }
  public set teamId(value: string) {
    this._teamId = value;
  }
  public resetTeamId() {
    this._teamId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get teamIdInput() {
    return this._teamId;
  }

  // user_id - computed: false, optional: true, required: false
  private _userId?: string; 
  public get userId() {
    return this.getStringAttribute('user_id');
  }
  public set userId(value: string) {
    this._userId = value;
  }
  public resetUserId() {
    this._userId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get userIdInput() {
    return this._userId;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      enabled: cdktn.booleanToTerraform(this._enabled),
      input_tokens_per_minute: cdktn.numberToTerraform(this._inputTokensPerMinute),
      mode: cdktn.stringToTerraform(this._mode),
      name: cdktn.stringToTerraform(this._name),
      output_tokens_per_minute: cdktn.numberToTerraform(this._outputTokensPerMinute),
      requests_per_minute: cdktn.numberToTerraform(this._requestsPerMinute),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      team_id: cdktn.stringToTerraform(this._teamId),
      user_id: cdktn.stringToTerraform(this._userId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      enabled: {
        value: cdktn.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      input_tokens_per_minute: {
        value: cdktn.numberToHclTerraform(this._inputTokensPerMinute),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      mode: {
        value: cdktn.stringToHclTerraform(this._mode),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      output_tokens_per_minute: {
        value: cdktn.numberToHclTerraform(this._outputTokensPerMinute),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      requests_per_minute: {
        value: cdktn.numberToHclTerraform(this._requestsPerMinute),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      tags: {
        value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(this._tags),
        isBlock: false,
        type: "map",
        storageClassType: "stringMap",
      },
      team_id: {
        value: cdktn.stringToHclTerraform(this._teamId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      user_id: {
        value: cdktn.stringToHclTerraform(this._userId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
