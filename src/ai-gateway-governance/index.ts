/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface AiGatewayGovernanceConfig extends cdktn.TerraformMetaArguments {
  /**
  * Default data capture mode, used for requests that don't match a data capture override. `metadata_only` records request metadata without prompt or completion content. `full_capture` also records prompt and completion content. Valid values are `metadata_only`, `full_capture`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#data_capture_mode AiGatewayGovernance#data_capture_mode}
  */
  readonly dataCaptureMode: string;
  /**
  * Items that Metadata-only capture adds to spans. Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, set this attribute to an empty set (`[]`).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#metadata_capture AiGatewayGovernance#metadata_capture}
  */
  readonly metadataCapture?: string[];
  /**
  * Whether every request must reach a provider covered by a zero data retention agreement (`required`) or not (`off`). When unset, Terraform leaves the current requirement unchanged. Valid values are `off`, `required`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#zdr_mode AiGatewayGovernance#zdr_mode}
  */
  readonly zdrMode?: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance datadog_ai_gateway_governance}
*/
export class AiGatewayGovernance extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_ai_gateway_governance";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a AiGatewayGovernance resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the AiGatewayGovernance to import
  * @param importFromId The id of the existing AiGatewayGovernance that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the AiGatewayGovernance to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_ai_gateway_governance", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_governance datadog_ai_gateway_governance} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options AiGatewayGovernanceConfig
  */
  public constructor(scope: Construct, id: string, config: AiGatewayGovernanceConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_ai_gateway_governance',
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
    this._dataCaptureMode = config.dataCaptureMode;
    this._metadataCapture = config.metadataCapture;
    this._zdrMode = config.zdrMode;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // data_capture_mode - computed: false, optional: false, required: true
  private _dataCaptureMode?: string; 
  public get dataCaptureMode() {
    return this.getStringAttribute('data_capture_mode');
  }
  public set dataCaptureMode(value: string) {
    this._dataCaptureMode = value;
  }
  // Temporarily expose input value. Use with caution.
  public get dataCaptureModeInput() {
    return this._dataCaptureMode;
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

  // zdr_mode - computed: true, optional: true, required: false
  private _zdrMode?: string; 
  public get zdrMode() {
    return this.getStringAttribute('zdr_mode');
  }
  public set zdrMode(value: string) {
    this._zdrMode = value;
  }
  public resetZdrMode() {
    this._zdrMode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get zdrModeInput() {
    return this._zdrMode;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      data_capture_mode: cdktn.stringToTerraform(this._dataCaptureMode),
      metadata_capture: cdktn.listMapper(cdktn.stringToTerraform, false)(this._metadataCapture),
      zdr_mode: cdktn.stringToTerraform(this._zdrMode),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      data_capture_mode: {
        value: cdktn.stringToHclTerraform(this._dataCaptureMode),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      metadata_capture: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._metadataCapture),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      zdr_mode: {
        value: cdktn.stringToHclTerraform(this._zdrMode),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
