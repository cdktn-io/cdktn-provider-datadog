/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface GcpUcConfigConfig extends cdktn.TerraformMetaArguments {
  /**
  * The Google Cloud account ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#billing_account_id GcpUcConfig#billing_account_id}
  */
  readonly billingAccountId: string;
  /**
  * The Google Cloud bucket name used to store the Usage Cost export.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#bucket_name GcpUcConfig#bucket_name}
  */
  readonly bucketName: string;
  /**
  * The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from. Adding, changing, or removing it updates the account in place. Removing it turns the CUD metadata export off. A CUD metadata config set outside Terraform (for example in the Datadog UI) is ignored until it is declared here or the resource is imported. When the account is replaced, a CUD metadata config set outside Terraform is dropped unless it is declared here. Not available on the Government sites (US1-FED and US2-FED).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#cud_metadata_config GcpUcConfig#cud_metadata_config}
  */
  readonly cudMetadataConfig?: GcpUcConfigCudMetadataConfig;
  /**
  * The export dataset name used for the Google Cloud Usage Cost report.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_dataset_name GcpUcConfig#export_dataset_name}
  */
  readonly exportDatasetName: string;
  /**
  * The export prefix used for the Google Cloud Usage Cost report.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_prefix GcpUcConfig#export_prefix}
  */
  readonly exportPrefix?: string;
  /**
  * The name of the Google Cloud Usage Cost report.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_project_name GcpUcConfig#export_project_name}
  */
  readonly exportProjectName: string;
  /**
  * The unique Google Cloud service account email.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#service_account GcpUcConfig#service_account}
  */
  readonly serviceAccount: string;
}
export interface GcpUcConfigCudMetadataConfig {
  /**
  * The BigQuery dataset ID of the CUD metadata export.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#dataset_id GcpUcConfig#dataset_id}
  */
  readonly datasetId: string;
  /**
  * The Google Cloud project ID of the CUD metadata export.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#project_id GcpUcConfig#project_id}
  */
  readonly projectId: string;
  /**
  * The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#table_id GcpUcConfig#table_id}
  */
  readonly tableId: string;
}

export function gcpUcConfigCudMetadataConfigToTerraform(struct?: GcpUcConfigCudMetadataConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    dataset_id: cdktn.stringToTerraform(struct!.datasetId),
    project_id: cdktn.stringToTerraform(struct!.projectId),
    table_id: cdktn.stringToTerraform(struct!.tableId),
  }
}


export function gcpUcConfigCudMetadataConfigToHclTerraform(struct?: GcpUcConfigCudMetadataConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    dataset_id: {
      value: cdktn.stringToHclTerraform(struct!.datasetId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    project_id: {
      value: cdktn.stringToHclTerraform(struct!.projectId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    table_id: {
      value: cdktn.stringToHclTerraform(struct!.tableId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class GcpUcConfigCudMetadataConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): GcpUcConfigCudMetadataConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._datasetId !== undefined) {
      hasAnyValues = true;
      internalValueResult.datasetId = this._datasetId;
    }
    if (this._projectId !== undefined) {
      hasAnyValues = true;
      internalValueResult.projectId = this._projectId;
    }
    if (this._tableId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tableId = this._tableId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: GcpUcConfigCudMetadataConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._datasetId = undefined;
      this._projectId = undefined;
      this._tableId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._datasetId = value.datasetId;
      this._projectId = value.projectId;
      this._tableId = value.tableId;
    }
  }

  // dataset_id - computed: false, optional: false, required: true
  private _datasetId?: string; 
  public get datasetId() {
    return this.getStringAttribute('dataset_id');
  }
  public set datasetId(value: string) {
    this._datasetId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get datasetIdInput() {
    return this._datasetId;
  }

  // project_id - computed: false, optional: false, required: true
  private _projectId?: string; 
  public get projectId() {
    return this.getStringAttribute('project_id');
  }
  public set projectId(value: string) {
    this._projectId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get projectIdInput() {
    return this._projectId;
  }

  // table_id - computed: false, optional: false, required: true
  private _tableId?: string; 
  public get tableId() {
    return this.getStringAttribute('table_id');
  }
  public set tableId(value: string) {
    this._tableId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tableIdInput() {
    return this._tableId;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config datadog_gcp_uc_config}
*/
export class GcpUcConfig extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_gcp_uc_config";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the GcpUcConfig to import
  * @param importFromId The id of the existing GcpUcConfig that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the GcpUcConfig to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_gcp_uc_config", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config datadog_gcp_uc_config} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options GcpUcConfigConfig
  */
  public constructor(scope: Construct, id: string, config: GcpUcConfigConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_gcp_uc_config',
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
    this._billingAccountId = config.billingAccountId;
    this._bucketName = config.bucketName;
    this._cudMetadataConfig.internalValue = config.cudMetadataConfig;
    this._exportDatasetName = config.exportDatasetName;
    this._exportPrefix = config.exportPrefix;
    this._exportProjectName = config.exportProjectName;
    this._serviceAccount = config.serviceAccount;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // billing_account_id - computed: false, optional: false, required: true
  private _billingAccountId?: string; 
  public get billingAccountId() {
    return this.getStringAttribute('billing_account_id');
  }
  public set billingAccountId(value: string) {
    this._billingAccountId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get billingAccountIdInput() {
    return this._billingAccountId;
  }

  // bucket_name - computed: false, optional: false, required: true
  private _bucketName?: string; 
  public get bucketName() {
    return this.getStringAttribute('bucket_name');
  }
  public set bucketName(value: string) {
    this._bucketName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketNameInput() {
    return this._bucketName;
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // cud_metadata_config - computed: false, optional: true, required: false
  private _cudMetadataConfig = new GcpUcConfigCudMetadataConfigOutputReference(this, "cud_metadata_config");
  public get cudMetadataConfig() {
    return this._cudMetadataConfig;
  }
  public putCudMetadataConfig(value: GcpUcConfigCudMetadataConfig) {
    this._cudMetadataConfig.internalValue = value;
  }
  public resetCudMetadataConfig() {
    this._cudMetadataConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cudMetadataConfigInput() {
    return this._cudMetadataConfig.internalValue;
  }

  // cud_metadata_error_codes - computed: true, optional: false, required: false
  public get cudMetadataErrorCodes() {
    return this.getNumberListAttribute('cud_metadata_error_codes');
  }

  // cud_metadata_state - computed: true, optional: false, required: false
  public get cudMetadataState() {
    return this.getStringAttribute('cud_metadata_state');
  }

  // cud_metadata_status_updated_at - computed: true, optional: false, required: false
  public get cudMetadataStatusUpdatedAt() {
    return this.getStringAttribute('cud_metadata_status_updated_at');
  }

  // dataset - computed: true, optional: false, required: false
  public get dataset() {
    return this.getStringAttribute('dataset');
  }

  // error_messages - computed: true, optional: false, required: false
  public get errorMessages() {
    return this.getListAttribute('error_messages');
  }

  // export_dataset_name - computed: false, optional: false, required: true
  private _exportDatasetName?: string; 
  public get exportDatasetName() {
    return this.getStringAttribute('export_dataset_name');
  }
  public set exportDatasetName(value: string) {
    this._exportDatasetName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get exportDatasetNameInput() {
    return this._exportDatasetName;
  }

  // export_prefix - computed: false, optional: true, required: false
  private _exportPrefix?: string; 
  public get exportPrefix() {
    return this.getStringAttribute('export_prefix');
  }
  public set exportPrefix(value: string) {
    this._exportPrefix = value;
  }
  public resetExportPrefix() {
    this._exportPrefix = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get exportPrefixInput() {
    return this._exportPrefix;
  }

  // export_project_name - computed: false, optional: false, required: true
  private _exportProjectName?: string; 
  public get exportProjectName() {
    return this.getStringAttribute('export_project_name');
  }
  public set exportProjectName(value: string) {
    this._exportProjectName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get exportProjectNameInput() {
    return this._exportProjectName;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // months - computed: true, optional: false, required: false
  public get months() {
    return this.getNumberAttribute('months');
  }

  // service_account - computed: false, optional: false, required: true
  private _serviceAccount?: string; 
  public get serviceAccount() {
    return this.getStringAttribute('service_account');
  }
  public set serviceAccount(value: string) {
    this._serviceAccount = value;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceAccountInput() {
    return this._serviceAccount;
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // status_updated_at - computed: true, optional: false, required: false
  public get statusUpdatedAt() {
    return this.getStringAttribute('status_updated_at');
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
      billing_account_id: cdktn.stringToTerraform(this._billingAccountId),
      bucket_name: cdktn.stringToTerraform(this._bucketName),
      cud_metadata_config: gcpUcConfigCudMetadataConfigToTerraform(this._cudMetadataConfig.internalValue),
      export_dataset_name: cdktn.stringToTerraform(this._exportDatasetName),
      export_prefix: cdktn.stringToTerraform(this._exportPrefix),
      export_project_name: cdktn.stringToTerraform(this._exportProjectName),
      service_account: cdktn.stringToTerraform(this._serviceAccount),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      billing_account_id: {
        value: cdktn.stringToHclTerraform(this._billingAccountId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      bucket_name: {
        value: cdktn.stringToHclTerraform(this._bucketName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      cud_metadata_config: {
        value: gcpUcConfigCudMetadataConfigToHclTerraform(this._cudMetadataConfig.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "GcpUcConfigCudMetadataConfig",
      },
      export_dataset_name: {
        value: cdktn.stringToHclTerraform(this._exportDatasetName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      export_prefix: {
        value: cdktn.stringToHclTerraform(this._exportPrefix),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      export_project_name: {
        value: cdktn.stringToHclTerraform(this._exportProjectName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      service_account: {
        value: cdktn.stringToHclTerraform(this._serviceAccount),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
