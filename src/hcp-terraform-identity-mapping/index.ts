/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/hcp_terraform_identity_mapping
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface HcpTerraformIdentityMappingConfig extends cdktn.TerraformMetaArguments {
  /**
  * The email or handle of the Datadog user or service account that the HCP Terraform workload authenticates as. For a Terraform-managed service account, prefer the stable UUID exported by `datadog_service_account.id`; Datadog accepts it as the service account identifier. Datadog normalizes an email to the account's handle, so the handle form is the only value that survives `terraform import` unchanged — importing a mapping configured by email produces a diff on this attribute, which forces replacement. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/hcp_terraform_identity_mapping#account_identifier HcpTerraformIdentityMapping#account_identifier}
  */
  readonly accountIdentifier: string;
  /**
  * The HCP Terraform workload identity token issuer URL. Must be `https://app.terraform.io` for HCP Terraform US or `https://app.eu.terraform.io` for HCP Terraform EU. Valid values are `https://app.terraform.io`, `https://app.eu.terraform.io`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/hcp_terraform_identity_mapping#issuer_url HcpTerraformIdentityMapping#issuer_url}
  */
  readonly issuerUrl: string;
  /**
  * The pattern matched against the `sub` claim of HCP Terraform workload identity tokens. Use `organization:<org>:project:<project>:workspace:<workspace>:run_phase:<plan|apply>` for workspace runs, or `organization:<org>:module:<module>:operation:test_run` for module test runs. Segments are HCP Terraform names, not IDs; any segment except the organization may be `*`. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/hcp_terraform_identity_mapping#sub_pattern HcpTerraformIdentityMapping#sub_pattern}
  */
  readonly subPattern: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/hcp_terraform_identity_mapping datadog_hcp_terraform_identity_mapping}
*/
export class HcpTerraformIdentityMapping extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_hcp_terraform_identity_mapping";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a HcpTerraformIdentityMapping resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the HcpTerraformIdentityMapping to import
  * @param importFromId The id of the existing HcpTerraformIdentityMapping that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/hcp_terraform_identity_mapping#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the HcpTerraformIdentityMapping to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_hcp_terraform_identity_mapping", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/hcp_terraform_identity_mapping datadog_hcp_terraform_identity_mapping} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options HcpTerraformIdentityMappingConfig
  */
  public constructor(scope: Construct, id: string, config: HcpTerraformIdentityMappingConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_hcp_terraform_identity_mapping',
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
    this._accountIdentifier = config.accountIdentifier;
    this._issuerUrl = config.issuerUrl;
    this._subPattern = config.subPattern;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // account_identifier - computed: false, optional: false, required: true
  private _accountIdentifier?: string; 
  public get accountIdentifier() {
    return this.getStringAttribute('account_identifier');
  }
  public set accountIdentifier(value: string) {
    this._accountIdentifier = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accountIdentifierInput() {
    return this._accountIdentifier;
  }

  // account_uuid - computed: true, optional: false, required: false
  public get accountUuid() {
    return this.getStringAttribute('account_uuid');
  }

  // audience - computed: true, optional: false, required: false
  public get audience() {
    return this.getStringAttribute('audience');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // issuer_url - computed: false, optional: false, required: true
  private _issuerUrl?: string; 
  public get issuerUrl() {
    return this.getStringAttribute('issuer_url');
  }
  public set issuerUrl(value: string) {
    this._issuerUrl = value;
  }
  // Temporarily expose input value. Use with caution.
  public get issuerUrlInput() {
    return this._issuerUrl;
  }

  // sub_pattern - computed: false, optional: false, required: true
  private _subPattern?: string; 
  public get subPattern() {
    return this.getStringAttribute('sub_pattern');
  }
  public set subPattern(value: string) {
    this._subPattern = value;
  }
  // Temporarily expose input value. Use with caution.
  public get subPatternInput() {
    return this._subPattern;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      account_identifier: cdktn.stringToTerraform(this._accountIdentifier),
      issuer_url: cdktn.stringToTerraform(this._issuerUrl),
      sub_pattern: cdktn.stringToTerraform(this._subPattern),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      account_identifier: {
        value: cdktn.stringToHclTerraform(this._accountIdentifier),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      issuer_url: {
        value: cdktn.stringToHclTerraform(this._issuerUrl),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      sub_pattern: {
        value: cdktn.stringToHclTerraform(this._subPattern),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
