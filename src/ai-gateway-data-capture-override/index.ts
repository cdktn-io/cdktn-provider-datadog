/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AiGatewayDataCaptureOverrideConfig extends cdktn.TerraformMetaArguments {
  /**
  * Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one. The API rejects such a change without it. Defaults to `false`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override#confirm_full_capture AiGatewayDataCaptureOverride#confirm_full_capture}
  */
  readonly confirmFullCapture?: boolean | cdktn.IResolvable;
  /**
  * Items that Metadata-only capture adds to matching spans. Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, use an empty set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override#metadata_capture AiGatewayDataCaptureOverride#metadata_capture}
  */
  readonly metadataCapture?: string[];
  /**
  * Data capture mode for matching requests. `metadata_only` records request metadata without prompt or completion content; `full_capture` also records content. Valid values are `metadata_only`, `full_capture`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override#mode AiGatewayDataCaptureOverride#mode}
  */
  readonly mode: string;
  /**
  * Display name of the override. Names need not be unique. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override#name AiGatewayDataCaptureOverride#name}
  */
  readonly name: string;
  /**
  * Request tags the override matches, such as `provider`, `model`, or `ml_app`. A request matches when it has all of these tags. Keys must be lowercase.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override#tags AiGatewayDataCaptureOverride#tags}
  */
  readonly tags?: { [key: string]: string };
  /**
  * UUID of a Datadog Team. When set, the override matches requests that select this team with the `x-ai-gateway-team` header. At least one of `team_id`, `user_id`, and `tags` is required.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override#team_id AiGatewayDataCaptureOverride#team_id}
  */
  readonly teamId?: string;
  /**
  * UUID of a Datadog user. When set, the override matches requests from this user.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override#user_id AiGatewayDataCaptureOverride#user_id}
  */
  readonly userId?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override datadog_ai_gateway_data_capture_override}
*/
export class AiGatewayDataCaptureOverride extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_ai_gateway_data_capture_override";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AiGatewayDataCaptureOverride to import
  * @param importFromId The id of the existing AiGatewayDataCaptureOverride that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AiGatewayDataCaptureOverride to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_ai_gateway_data_capture_override", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/ai_gateway_data_capture_override datadog_ai_gateway_data_capture_override} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AiGatewayDataCaptureOverrideConfig
  */
  public constructor(scope: Construct, id: string, config: AiGatewayDataCaptureOverrideConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_ai_gateway_data_capture_override',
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
    this._confirmFullCapture = config.confirmFullCapture;
    this._metadataCapture = config.metadataCapture;
    this._mode = config.mode;
    this._name = config.name;
    this._tags = config.tags;
    this._teamId = config.teamId;
    this._userId = config.userId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // confirm_full_capture - computed: true, optional: true, required: false
  private _confirmFullCapture?: boolean | cdktn.IResolvable; 
  public get confirmFullCapture() {
    return this.getBooleanAttribute('confirm_full_capture');
  }
  public set confirmFullCapture(value: boolean | cdktn.IResolvable) {
    this._confirmFullCapture = value;
  }
  public resetConfirmFullCapture() {
    this._confirmFullCapture = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get confirmFullCaptureInput() {
    return this._confirmFullCapture;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // metadata_capture - computed: true, optional: true, required: false
  private _metadataCapture?: string[]; 
  public get metadataCapture() {
    return cdktn.Fn.tolist(this.getListAttribute('metadata_capture'));
  }
  public set metadataCapture(value: string[]) {
    this._metadataCapture = value;
  }
  public resetMetadataCapture() {
    this._metadataCapture = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metadataCaptureInput() {
    return this._metadataCapture;
  }

  // mode - computed: false, optional: false, required: true
  private _mode?: string; 
  public get mode() {
    return this.getStringAttribute('mode');
  }
  public set mode(value: string) {
    this._mode = value;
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

  // revision - computed: true, optional: false, required: false
  public get revision() {
    return this.getNumberAttribute('revision');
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
      confirm_full_capture: cdktn.booleanToTerraform(this._confirmFullCapture),
      metadata_capture: cdktn.listMapper(cdktn.stringToTerraform, false)(this._metadataCapture),
      mode: cdktn.stringToTerraform(this._mode),
      name: cdktn.stringToTerraform(this._name),
      tags: cdktn.hashMapper(cdktn.stringToTerraform)(this._tags),
      team_id: cdktn.stringToTerraform(this._teamId),
      user_id: cdktn.stringToTerraform(this._userId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      confirm_full_capture: {
        value: cdktn.booleanToHclTerraform(this._confirmFullCapture),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      metadata_capture: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._metadataCapture),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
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
