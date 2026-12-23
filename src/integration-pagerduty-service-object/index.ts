/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationPagerdutyServiceObjectConfig extends cdktn.TerraformMetaArguments {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object#id IntegrationPagerdutyServiceObject#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Your Service name associated service key in PagerDuty. This key may also be referred to as an Integration Key or Routing Key in the Pagerduty Integration [documentation](https://www.pagerduty.com/docs/guides/datadog-integration-guide/), UI, and within the [Pagerduty Provider for Terraform](https://registry.terraform.io/providers/PagerDuty/pagerduty/latest/docs/resources/service_integration#integration_key) Note: Since the Datadog API never returns service keys, it is impossible to detect [drifts](https://www.hashicorp.com/blog/detecting-and-managing-drift-with-terraform). The best way to solve a drift is to manually mark the Service Object resource with [terraform taint](https://www.terraform.io/docs/commands/taint.html) to have it destroyed and recreated. Exactly one of `service_key` or `service_key_wo` must be set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object#service_key IntegrationPagerdutyServiceObject#service_key}
  */
  readonly serviceKey?: string;
  /**
  * Write-only service key for the PagerDuty service. The value is not stored in the Terraform state. Exactly one of `service_key` or `service_key_wo` must be set. Must be used with `service_key_wo_version`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object#service_key_wo IntegrationPagerdutyServiceObject#service_key_wo}
  */
  readonly serviceKeyWo?: string;
  /**
  * Version for `service_key_wo` rotation. Changing this triggers an update.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object#service_key_wo_version IntegrationPagerdutyServiceObject#service_key_wo_version}
  */
  readonly serviceKeyWoVersion?: string;
  /**
  * Your Service name in PagerDuty.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object#service_name IntegrationPagerdutyServiceObject#service_name}
  */
  readonly serviceName: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object datadog_integration_pagerduty_service_object}
*/
export class IntegrationPagerdutyServiceObject extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_pagerduty_service_object";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationPagerdutyServiceObject resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationPagerdutyServiceObject to import
  * @param importFromId The id of the existing IntegrationPagerdutyServiceObject that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationPagerdutyServiceObject to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_pagerduty_service_object", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_pagerduty_service_object datadog_integration_pagerduty_service_object} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationPagerdutyServiceObjectConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationPagerdutyServiceObjectConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_pagerduty_service_object',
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
    this._id = config.id;
    this._serviceKey = config.serviceKey;
    this._serviceKeyWo = config.serviceKeyWo;
    this._serviceKeyWoVersion = config.serviceKeyWoVersion;
    this._serviceName = config.serviceName;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // service_key - computed: false, optional: true, required: false
  private _serviceKey?: string; 
  public get serviceKey() {
    return this.getStringAttribute('service_key');
  }
  public set serviceKey(value: string) {
    this._serviceKey = value;
  }
  public resetServiceKey() {
    this._serviceKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceKeyInput() {
    return this._serviceKey;
  }

  // service_key_wo - computed: false, optional: true, required: false
  private _serviceKeyWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get serviceKeyWo() {
    return this.getStringAttribute('service_key_wo');
  }
  public set serviceKeyWo(value: string) {
    this._serviceKeyWo = value;
  }
  public resetServiceKeyWo() {
    this._serviceKeyWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceKeyWoInput() {
    return this._serviceKeyWo;
  }

  // service_key_wo_version - computed: false, optional: true, required: false
  private _serviceKeyWoVersion?: string; 
  public get serviceKeyWoVersion() {
    return this.getStringAttribute('service_key_wo_version');
  }
  public set serviceKeyWoVersion(value: string) {
    this._serviceKeyWoVersion = value;
  }
  public resetServiceKeyWoVersion() {
    this._serviceKeyWoVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceKeyWoVersionInput() {
    return this._serviceKeyWoVersion;
  }

  // service_name - computed: false, optional: false, required: true
  private _serviceName?: string; 
  public get serviceName() {
    return this.getStringAttribute('service_name');
  }
  public set serviceName(value: string) {
    this._serviceName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceNameInput() {
    return this._serviceName;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      id: cdktn.stringToTerraform(this._id),
      service_key: cdktn.stringToTerraform(this._serviceKey),
      service_key_wo: this.markWriteOnlyAttribute(cdktn.stringToTerraform(this._serviceKeyWo)),
      service_key_wo_version: cdktn.stringToTerraform(this._serviceKeyWoVersion),
      service_name: cdktn.stringToTerraform(this._serviceName),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      id: {
        value: cdktn.stringToHclTerraform(this._id),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      service_key: {
        value: cdktn.stringToHclTerraform(this._serviceKey),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      service_key_wo: {
        value: this.markWriteOnlyAttribute(cdktn.stringToHclTerraform(this._serviceKeyWo)),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      service_key_wo_version: {
        value: cdktn.stringToHclTerraform(this._serviceKeyWoVersion),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      service_name: {
        value: cdktn.stringToHclTerraform(this._serviceName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
