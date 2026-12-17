/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationNebiusCloudAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Authentication configured on the Nebius Cloud integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#authentication IntegrationNebiusCloudAccount#authentication}
  */
  readonly authentication: IntegrationNebiusCloudAccountAuthentication;
  /**
  * Data Datadog collects from Nebius Cloud, keyed by dataflow id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#dataflows IntegrationNebiusCloudAccount#dataflows}
  */
  readonly dataflows?: IntegrationNebiusCloudAccountDataflows;
  /**
  * Human-readable name of the Nebius Cloud integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#name IntegrationNebiusCloudAccount#name}
  */
  readonly name: string;
  /**
  * Settings configured on the Nebius Cloud integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}
  */
  readonly settings: IntegrationNebiusCloudAccountSettings;
}
export interface IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth {
  /**
  * The authentication method type. Valid values are `nebius_service_account`. Defaults to `"nebius_service_account"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#auth_type IntegrationNebiusCloudAccount#auth_type}
  */
  readonly authType?: string;
  /**
  * The private key of the authorized key pair, in PEM format. Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `private_key_wo`. Prefer `private_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key IntegrationNebiusCloudAccount#private_key}
  */
  readonly privateKey?: string;
  /**
  * The private key of the authorized key pair, in PEM format. Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo IntegrationNebiusCloudAccount#private_key_wo}
  */
  readonly privateKeyWo?: string;
  /**
  * Version trigger for private_key_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo_version IntegrationNebiusCloudAccount#private_key_wo_version}
  */
  readonly privateKeyWoVersion?: string;
  /**
  * ID of the public key half of the authorized key pair. Omitted when unset.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#public_key_id IntegrationNebiusCloudAccount#public_key_id}
  */
  readonly publicKeyId?: string;
  /**
  * ID of the Nebius service account the account authenticates as.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#service_account_id IntegrationNebiusCloudAccount#service_account_id}
  */
  readonly serviceAccountId: string;
  /**
  * Nebius static API key with the OBSERVABILITY scope, used to query logs. Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `static_api_key_wo`. Prefer `static_api_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key IntegrationNebiusCloudAccount#static_api_key}
  */
  readonly staticApiKey?: string;
  /**
  * Nebius static API key with the OBSERVABILITY scope, used to query logs. Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo IntegrationNebiusCloudAccount#static_api_key_wo}
  */
  readonly staticApiKeyWo?: string;
  /**
  * Version trigger for static_api_key_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo_version IntegrationNebiusCloudAccount#static_api_key_wo_version}
  */
  readonly staticApiKeyWoVersion?: string;
}

export function integrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthToTerraform(struct?: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_type: cdktn.stringToTerraform(struct!.authType),
    private_key: cdktn.stringToTerraform(struct!.privateKey),
    private_key_wo: cdktn.stringToTerraform(struct!.privateKeyWo),
    private_key_wo_version: cdktn.stringToTerraform(struct!.privateKeyWoVersion),
    public_key_id: cdktn.stringToTerraform(struct!.publicKeyId),
    service_account_id: cdktn.stringToTerraform(struct!.serviceAccountId),
    static_api_key: cdktn.stringToTerraform(struct!.staticApiKey),
    static_api_key_wo: cdktn.stringToTerraform(struct!.staticApiKeyWo),
    static_api_key_wo_version: cdktn.stringToTerraform(struct!.staticApiKeyWoVersion),
  }
}


export function integrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthToHclTerraform(struct?: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    auth_type: {
      value: cdktn.stringToHclTerraform(struct!.authType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    private_key: {
      value: cdktn.stringToHclTerraform(struct!.privateKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    private_key_wo: {
      value: cdktn.stringToHclTerraform(struct!.privateKeyWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    private_key_wo_version: {
      value: cdktn.stringToHclTerraform(struct!.privateKeyWoVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    public_key_id: {
      value: cdktn.stringToHclTerraform(struct!.publicKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    service_account_id: {
      value: cdktn.stringToHclTerraform(struct!.serviceAccountId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    static_api_key: {
      value: cdktn.stringToHclTerraform(struct!.staticApiKey),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    static_api_key_wo: {
      value: cdktn.stringToHclTerraform(struct!.staticApiKeyWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    static_api_key_wo_version: {
      value: cdktn.stringToHclTerraform(struct!.staticApiKeyWoVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authType !== undefined) {
      hasAnyValues = true;
      internalValueResult.authType = this._authType;
    }
    if (this._privateKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.privateKey = this._privateKey;
    }
    if (this._privateKeyWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.privateKeyWo = this._privateKeyWo;
    }
    if (this._privateKeyWoVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.privateKeyWoVersion = this._privateKeyWoVersion;
    }
    if (this._publicKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.publicKeyId = this._publicKeyId;
    }
    if (this._serviceAccountId !== undefined) {
      hasAnyValues = true;
      internalValueResult.serviceAccountId = this._serviceAccountId;
    }
    if (this._staticApiKey !== undefined) {
      hasAnyValues = true;
      internalValueResult.staticApiKey = this._staticApiKey;
    }
    if (this._staticApiKeyWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.staticApiKeyWo = this._staticApiKeyWo;
    }
    if (this._staticApiKeyWoVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.staticApiKeyWoVersion = this._staticApiKeyWoVersion;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._authType = undefined;
      this._privateKey = undefined;
      this._privateKeyWo = undefined;
      this._privateKeyWoVersion = undefined;
      this._publicKeyId = undefined;
      this._serviceAccountId = undefined;
      this._staticApiKey = undefined;
      this._staticApiKeyWo = undefined;
      this._staticApiKeyWoVersion = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._authType = value.authType;
      this._privateKey = value.privateKey;
      this._privateKeyWo = value.privateKeyWo;
      this._privateKeyWoVersion = value.privateKeyWoVersion;
      this._publicKeyId = value.publicKeyId;
      this._serviceAccountId = value.serviceAccountId;
      this._staticApiKey = value.staticApiKey;
      this._staticApiKeyWo = value.staticApiKeyWo;
      this._staticApiKeyWoVersion = value.staticApiKeyWoVersion;
    }
  }

  // auth_type - computed: true, optional: true, required: false
  private _authType?: string; 
  public get authType() {
    return this.getStringAttribute('auth_type');
  }
  public set authType(value: string) {
    this._authType = value;
  }
  public resetAuthType() {
    this._authType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get authTypeInput() {
    return this._authType;
  }

  // private_key - computed: false, optional: true, required: false
  private _privateKey?: string; 
  public get privateKey() {
    return this.getStringAttribute('private_key');
  }
  public set privateKey(value: string) {
    this._privateKey = value;
  }
  public resetPrivateKey() {
    this._privateKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get privateKeyInput() {
    return this._privateKey;
  }

  // private_key_wo - computed: false, optional: true, required: false
  private _privateKeyWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get privateKeyWo() {
    return this.getStringAttribute('private_key_wo');
  }
  public set privateKeyWo(value: string) {
    this._privateKeyWo = value;
  }
  public resetPrivateKeyWo() {
    this._privateKeyWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get privateKeyWoInput() {
    return this._privateKeyWo;
  }

  // private_key_wo_version - computed: false, optional: true, required: false
  private _privateKeyWoVersion?: string; 
  public get privateKeyWoVersion() {
    return this.getStringAttribute('private_key_wo_version');
  }
  public set privateKeyWoVersion(value: string) {
    this._privateKeyWoVersion = value;
  }
  public resetPrivateKeyWoVersion() {
    this._privateKeyWoVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get privateKeyWoVersionInput() {
    return this._privateKeyWoVersion;
  }

  // public_key_id - computed: true, optional: true, required: false
  private _publicKeyId?: string; 
  public get publicKeyId() {
    return this.getStringAttribute('public_key_id');
  }
  public set publicKeyId(value: string) {
    this._publicKeyId = value;
  }
  public resetPublicKeyId() {
    this._publicKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get publicKeyIdInput() {
    return this._publicKeyId;
  }

  // service_account_id - computed: false, optional: false, required: true
  private _serviceAccountId?: string; 
  public get serviceAccountId() {
    return this.getStringAttribute('service_account_id');
  }
  public set serviceAccountId(value: string) {
    this._serviceAccountId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceAccountIdInput() {
    return this._serviceAccountId;
  }

  // static_api_key - computed: false, optional: true, required: false
  private _staticApiKey?: string; 
  public get staticApiKey() {
    return this.getStringAttribute('static_api_key');
  }
  public set staticApiKey(value: string) {
    this._staticApiKey = value;
  }
  public resetStaticApiKey() {
    this._staticApiKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get staticApiKeyInput() {
    return this._staticApiKey;
  }

  // static_api_key_wo - computed: false, optional: true, required: false
  private _staticApiKeyWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get staticApiKeyWo() {
    return this.getStringAttribute('static_api_key_wo');
  }
  public set staticApiKeyWo(value: string) {
    this._staticApiKeyWo = value;
  }
  public resetStaticApiKeyWo() {
    this._staticApiKeyWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get staticApiKeyWoInput() {
    return this._staticApiKeyWo;
  }

  // static_api_key_wo_version - computed: false, optional: true, required: false
  private _staticApiKeyWoVersion?: string; 
  public get staticApiKeyWoVersion() {
    return this.getStringAttribute('static_api_key_wo_version');
  }
  public set staticApiKeyWoVersion(value: string) {
    this._staticApiKeyWoVersion = value;
  }
  public resetStaticApiKeyWoVersion() {
    this._staticApiKeyWoVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get staticApiKeyWoVersionInput() {
    return this._staticApiKeyWoVersion;
  }
}
export interface IntegrationNebiusCloudAccountAuthentication {
  /**
  * The service-account key pair authentication method configured on the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_integration_account_service_account_auth IntegrationNebiusCloudAccount#nebius_cloud_integration_account_service_account_auth}
  */
  readonly nebiusCloudIntegrationAccountServiceAccountAuth?: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth;
}

export function integrationNebiusCloudAccountAuthenticationToTerraform(struct?: IntegrationNebiusCloudAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    nebius_cloud_integration_account_service_account_auth: integrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthToTerraform(struct!.nebiusCloudIntegrationAccountServiceAccountAuth),
  }
}


export function integrationNebiusCloudAccountAuthenticationToHclTerraform(struct?: IntegrationNebiusCloudAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    nebius_cloud_integration_account_service_account_auth: {
      value: integrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthToHclTerraform(struct!.nebiusCloudIntegrationAccountServiceAccountAuth),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._nebiusCloudIntegrationAccountServiceAccountAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.nebiusCloudIntegrationAccountServiceAccountAuth = this._nebiusCloudIntegrationAccountServiceAccountAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._nebiusCloudIntegrationAccountServiceAccountAuth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._nebiusCloudIntegrationAccountServiceAccountAuth.internalValue = value.nebiusCloudIntegrationAccountServiceAccountAuth;
    }
  }

  // nebius_cloud_integration_account_service_account_auth - computed: false, optional: true, required: false
  private _nebiusCloudIntegrationAccountServiceAccountAuth = new IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference(this, "nebius_cloud_integration_account_service_account_auth");
  public get nebiusCloudIntegrationAccountServiceAccountAuth() {
    return this._nebiusCloudIntegrationAccountServiceAccountAuth;
  }
  public putNebiusCloudIntegrationAccountServiceAccountAuth(value: IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth) {
    this._nebiusCloudIntegrationAccountServiceAccountAuth.internalValue = value;
  }
  public resetNebiusCloudIntegrationAccountServiceAccountAuth() {
    this._nebiusCloudIntegrationAccountServiceAccountAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nebiusCloudIntegrationAccountServiceAccountAuthInput() {
    return this._nebiusCloudIntegrationAccountServiceAccountAuth.internalValue;
  }
}
export interface IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings {
  /**
  * ID of the Nebius Object Storage access key used to read the cost export bucket.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_id IntegrationNebiusCloudAccount#access_key_id}
  */
  readonly accessKeyId?: string;
  /**
  * Secret access key for the access key ID. Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. Conflicts with `access_key_secret_wo`. Prefer `access_key_secret_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret IntegrationNebiusCloudAccount#access_key_secret}
  */
  readonly accessKeySecret?: string;
  /**
  * Secret access key for the access key ID. Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo IntegrationNebiusCloudAccount#access_key_secret_wo}
  */
  readonly accessKeySecretWo?: string;
  /**
  * Version trigger for access_key_secret_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo_version IntegrationNebiusCloudAccount#access_key_secret_wo_version}
  */
  readonly accessKeySecretWoVersion?: string;
  /**
  * Name of the Nebius Object Storage bucket holding the cost export.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_name IntegrationNebiusCloudAccount#bucket_name}
  */
  readonly bucketName?: string;
  /**
  * Prefix path within the bucket that locates the cost export.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_prefix_path IntegrationNebiusCloudAccount#bucket_prefix_path}
  */
  readonly bucketPrefixPath?: string;
  /**
  * Region of the Nebius Object Storage bucket, such as `eu-north1`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_region IntegrationNebiusCloudAccount#bucket_region}
  */
  readonly bucketRegion?: string;
}

export function integrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsToTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    access_key_id: cdktn.stringToTerraform(struct!.accessKeyId),
    access_key_secret: cdktn.stringToTerraform(struct!.accessKeySecret),
    access_key_secret_wo: cdktn.stringToTerraform(struct!.accessKeySecretWo),
    access_key_secret_wo_version: cdktn.stringToTerraform(struct!.accessKeySecretWoVersion),
    bucket_name: cdktn.stringToTerraform(struct!.bucketName),
    bucket_prefix_path: cdktn.stringToTerraform(struct!.bucketPrefixPath),
    bucket_region: cdktn.stringToTerraform(struct!.bucketRegion),
  }
}


export function integrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsToHclTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    access_key_id: {
      value: cdktn.stringToHclTerraform(struct!.accessKeyId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    access_key_secret: {
      value: cdktn.stringToHclTerraform(struct!.accessKeySecret),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    access_key_secret_wo: {
      value: cdktn.stringToHclTerraform(struct!.accessKeySecretWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    access_key_secret_wo_version: {
      value: cdktn.stringToHclTerraform(struct!.accessKeySecretWoVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    bucket_name: {
      value: cdktn.stringToHclTerraform(struct!.bucketName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    bucket_prefix_path: {
      value: cdktn.stringToHclTerraform(struct!.bucketPrefixPath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    bucket_region: {
      value: cdktn.stringToHclTerraform(struct!.bucketRegion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accessKeyId !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeyId = this._accessKeyId;
    }
    if (this._accessKeySecret !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeySecret = this._accessKeySecret;
    }
    if (this._accessKeySecretWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeySecretWo = this._accessKeySecretWo;
    }
    if (this._accessKeySecretWoVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.accessKeySecretWoVersion = this._accessKeySecretWoVersion;
    }
    if (this._bucketName !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketName = this._bucketName;
    }
    if (this._bucketPrefixPath !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketPrefixPath = this._bucketPrefixPath;
    }
    if (this._bucketRegion !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketRegion = this._bucketRegion;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accessKeyId = undefined;
      this._accessKeySecret = undefined;
      this._accessKeySecretWo = undefined;
      this._accessKeySecretWoVersion = undefined;
      this._bucketName = undefined;
      this._bucketPrefixPath = undefined;
      this._bucketRegion = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accessKeyId = value.accessKeyId;
      this._accessKeySecret = value.accessKeySecret;
      this._accessKeySecretWo = value.accessKeySecretWo;
      this._accessKeySecretWoVersion = value.accessKeySecretWoVersion;
      this._bucketName = value.bucketName;
      this._bucketPrefixPath = value.bucketPrefixPath;
      this._bucketRegion = value.bucketRegion;
    }
  }

  // access_key_id - computed: true, optional: true, required: false
  private _accessKeyId?: string; 
  public get accessKeyId() {
    return this.getStringAttribute('access_key_id');
  }
  public set accessKeyId(value: string) {
    this._accessKeyId = value;
  }
  public resetAccessKeyId() {
    this._accessKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeyIdInput() {
    return this._accessKeyId;
  }

  // access_key_secret - computed: false, optional: true, required: false
  private _accessKeySecret?: string; 
  public get accessKeySecret() {
    return this.getStringAttribute('access_key_secret');
  }
  public set accessKeySecret(value: string) {
    this._accessKeySecret = value;
  }
  public resetAccessKeySecret() {
    this._accessKeySecret = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeySecretInput() {
    return this._accessKeySecret;
  }

  // access_key_secret_wo - computed: false, optional: true, required: false
  private _accessKeySecretWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get accessKeySecretWo() {
    return this.getStringAttribute('access_key_secret_wo');
  }
  public set accessKeySecretWo(value: string) {
    this._accessKeySecretWo = value;
  }
  public resetAccessKeySecretWo() {
    this._accessKeySecretWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeySecretWoInput() {
    return this._accessKeySecretWo;
  }

  // access_key_secret_wo_version - computed: false, optional: true, required: false
  private _accessKeySecretWoVersion?: string; 
  public get accessKeySecretWoVersion() {
    return this.getStringAttribute('access_key_secret_wo_version');
  }
  public set accessKeySecretWoVersion(value: string) {
    this._accessKeySecretWoVersion = value;
  }
  public resetAccessKeySecretWoVersion() {
    this._accessKeySecretWoVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accessKeySecretWoVersionInput() {
    return this._accessKeySecretWoVersion;
  }

  // bucket_name - computed: true, optional: true, required: false
  private _bucketName?: string; 
  public get bucketName() {
    return this.getStringAttribute('bucket_name');
  }
  public set bucketName(value: string) {
    this._bucketName = value;
  }
  public resetBucketName() {
    this._bucketName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketNameInput() {
    return this._bucketName;
  }

  // bucket_prefix_path - computed: true, optional: true, required: false
  private _bucketPrefixPath?: string; 
  public get bucketPrefixPath() {
    return this.getStringAttribute('bucket_prefix_path');
  }
  public set bucketPrefixPath(value: string) {
    this._bucketPrefixPath = value;
  }
  public resetBucketPrefixPath() {
    this._bucketPrefixPath = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketPrefixPathInput() {
    return this._bucketPrefixPath;
  }

  // bucket_region - computed: true, optional: true, required: false
  private _bucketRegion?: string; 
  public get bucketRegion() {
    return this.getStringAttribute('bucket_region');
  }
  public set bucketRegion(value: string) {
    this._bucketRegion = value;
  }
  public resetBucketRegion() {
    this._bucketRegion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketRegionInput() {
    return this._bucketRegion;
  }
}
export interface IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection {
  /**
  * Whether Datadog collects this data. Absent when the dataflow has never been configured.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Settings of the Cloud Cost Management dataflow.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}
  */
  readonly settings?: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings;
}

export function integrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionToTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    settings: integrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsToTerraform(struct!.settings),
  }
}


export function integrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionToHclTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    settings: {
      value: integrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsToHclTerraform(struct!.settings),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.settings = this._settings?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
      this._settings.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
      this._settings.internalValue = value.settings;
    }
  }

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

  // settings - computed: false, optional: true, required: false
  private _settings = new IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings) {
    this._settings.internalValue = value;
  }
  public resetSettings() {
    this._settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get settingsInput() {
    return this._settings.internalValue;
  }
}
export interface IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings {
  /**
  * Nebius log integrations collected, such as `nebius-cloud-compute` and `default`. Absent when no service is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled_services IntegrationNebiusCloudAccount#enabled_services}
  */
  readonly enabledServices?: string[];
}

export function integrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsToTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled_services: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.enabledServices),
  }
}


export function integrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsToHclTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled_services: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.enabledServices),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabledServices !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabledServices = this._enabledServices;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabledServices = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabledServices = value.enabledServices;
    }
  }

  // enabled_services - computed: true, optional: true, required: false
  private _enabledServices?: string[]; 
  public get enabledServices() {
    return this.getListAttribute('enabled_services');
  }
  public set enabledServices(value: string[]) {
    this._enabledServices = value;
  }
  public resetEnabledServices() {
    this._enabledServices = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledServicesInput() {
    return this._enabledServices;
  }
}
export interface IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs {
  /**
  * Whether Datadog collects logs. Absent when no service is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Settings of the logs dataflow.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}
  */
  readonly settings?: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings;
}

export function integrationNebiusCloudAccountDataflowsNebiusCloudLogsToTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    settings: integrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsToTerraform(struct!.settings),
  }
}


export function integrationNebiusCloudAccountDataflowsNebiusCloudLogsToHclTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    settings: {
      value: integrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsToHclTerraform(struct!.settings),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._settings?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.settings = this._settings?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
      this._settings.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
      this._settings.internalValue = value.settings;
    }
  }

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

  // settings - computed: true, optional: true, required: false
  private _settings = new IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings) {
    this._settings.internalValue = value;
  }
  public resetSettings() {
    this._settings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get settingsInput() {
    return this._settings.internalValue;
  }
}
export interface IntegrationNebiusCloudAccountDataflowsNebiusCloudResources {
  /**
  * Whether Datadog collects this data. Absent when the dataflow has never been configured, in which case collection runs when `authentication.public_key_id` is set.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationNebiusCloudAccountDataflowsNebiusCloudResourcesToTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudResources | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationNebiusCloudAccountDataflowsNebiusCloudResourcesToHclTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudResources | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountDataflowsNebiusCloudResources | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudResources | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
    }
  }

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
}
export interface IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection {
  /**
  * Whether Datadog collects this data. Absent when the dataflow has never been configured.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionToTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionToHclTerraform(struct?: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
    }
  }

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
}
export interface IntegrationNebiusCloudAccountDataflows {
  /**
  * Cloud cost data read from a Nebius Object Storage bucket export and used by [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires a bucket holding your cost export and a Nebius access key pair that can read it; without both this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_cost_collection IntegrationNebiusCloudAccount#nebius_cloud_cost_collection}
  */
  readonly nebiusCloudCostCollection?: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection;
  /**
  * Logs from your Nebius tenant: Kubernetes control plane and audit logs, tenant-level audit events, compute serial console logs, cloud apps and AI inference logs, PostgreSQL logs, and MLflow logs, collected from the services named in `settings.enabled_services`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_logs IntegrationNebiusCloudAccount#nebius_cloud_logs}
  */
  readonly nebiusCloudLogs?: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs;
  /**
  * Metadata about resources in your Nebius tenant, such as compute instances and Kubernetes clusters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_resources IntegrationNebiusCloudAccount#nebius_cloud_resources}
  */
  readonly nebiusCloudResources?: IntegrationNebiusCloudAccountDataflowsNebiusCloudResources;
  /**
  * Usage metrics tracked against your Nebius service quotas, such as `nebius_cloud.servicequota.percentage_used` and `nebius_cloud.servicequota.limit`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_service_quota_collection IntegrationNebiusCloudAccount#nebius_cloud_service_quota_collection}
  */
  readonly nebiusCloudServiceQuotaCollection?: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection;
}

export function integrationNebiusCloudAccountDataflowsToTerraform(struct?: IntegrationNebiusCloudAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    nebius_cloud_cost_collection: integrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionToTerraform(struct!.nebiusCloudCostCollection),
    nebius_cloud_logs: integrationNebiusCloudAccountDataflowsNebiusCloudLogsToTerraform(struct!.nebiusCloudLogs),
    nebius_cloud_resources: integrationNebiusCloudAccountDataflowsNebiusCloudResourcesToTerraform(struct!.nebiusCloudResources),
    nebius_cloud_service_quota_collection: integrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionToTerraform(struct!.nebiusCloudServiceQuotaCollection),
  }
}


export function integrationNebiusCloudAccountDataflowsToHclTerraform(struct?: IntegrationNebiusCloudAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    nebius_cloud_cost_collection: {
      value: integrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionToHclTerraform(struct!.nebiusCloudCostCollection),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection",
    },
    nebius_cloud_logs: {
      value: integrationNebiusCloudAccountDataflowsNebiusCloudLogsToHclTerraform(struct!.nebiusCloudLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs",
    },
    nebius_cloud_resources: {
      value: integrationNebiusCloudAccountDataflowsNebiusCloudResourcesToHclTerraform(struct!.nebiusCloudResources),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationNebiusCloudAccountDataflowsNebiusCloudResources",
    },
    nebius_cloud_service_quota_collection: {
      value: integrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionToHclTerraform(struct!.nebiusCloudServiceQuotaCollection),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountDataflowsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountDataflows | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._nebiusCloudCostCollection?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.nebiusCloudCostCollection = this._nebiusCloudCostCollection?.internalValue;
    }
    if (this._nebiusCloudLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.nebiusCloudLogs = this._nebiusCloudLogs?.internalValue;
    }
    if (this._nebiusCloudResources?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.nebiusCloudResources = this._nebiusCloudResources?.internalValue;
    }
    if (this._nebiusCloudServiceQuotaCollection?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.nebiusCloudServiceQuotaCollection = this._nebiusCloudServiceQuotaCollection?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountDataflows | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._nebiusCloudCostCollection.internalValue = undefined;
      this._nebiusCloudLogs.internalValue = undefined;
      this._nebiusCloudResources.internalValue = undefined;
      this._nebiusCloudServiceQuotaCollection.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._nebiusCloudCostCollection.internalValue = value.nebiusCloudCostCollection;
      this._nebiusCloudLogs.internalValue = value.nebiusCloudLogs;
      this._nebiusCloudResources.internalValue = value.nebiusCloudResources;
      this._nebiusCloudServiceQuotaCollection.internalValue = value.nebiusCloudServiceQuotaCollection;
    }
  }

  // nebius_cloud_cost_collection - computed: false, optional: true, required: false
  private _nebiusCloudCostCollection = new IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference(this, "nebius_cloud_cost_collection");
  public get nebiusCloudCostCollection() {
    return this._nebiusCloudCostCollection;
  }
  public putNebiusCloudCostCollection(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection) {
    this._nebiusCloudCostCollection.internalValue = value;
  }
  public resetNebiusCloudCostCollection() {
    this._nebiusCloudCostCollection.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nebiusCloudCostCollectionInput() {
    return this._nebiusCloudCostCollection.internalValue;
  }

  // nebius_cloud_logs - computed: true, optional: true, required: false
  private _nebiusCloudLogs = new IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference(this, "nebius_cloud_logs");
  public get nebiusCloudLogs() {
    return this._nebiusCloudLogs;
  }
  public putNebiusCloudLogs(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs) {
    this._nebiusCloudLogs.internalValue = value;
  }
  public resetNebiusCloudLogs() {
    this._nebiusCloudLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nebiusCloudLogsInput() {
    return this._nebiusCloudLogs.internalValue;
  }

  // nebius_cloud_resources - computed: true, optional: true, required: false
  private _nebiusCloudResources = new IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference(this, "nebius_cloud_resources");
  public get nebiusCloudResources() {
    return this._nebiusCloudResources;
  }
  public putNebiusCloudResources(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudResources) {
    this._nebiusCloudResources.internalValue = value;
  }
  public resetNebiusCloudResources() {
    this._nebiusCloudResources.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nebiusCloudResourcesInput() {
    return this._nebiusCloudResources.internalValue;
  }

  // nebius_cloud_service_quota_collection - computed: true, optional: true, required: false
  private _nebiusCloudServiceQuotaCollection = new IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference(this, "nebius_cloud_service_quota_collection");
  public get nebiusCloudServiceQuotaCollection() {
    return this._nebiusCloudServiceQuotaCollection;
  }
  public putNebiusCloudServiceQuotaCollection(value: IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection) {
    this._nebiusCloudServiceQuotaCollection.internalValue = value;
  }
  public resetNebiusCloudServiceQuotaCollection() {
    this._nebiusCloudServiceQuotaCollection.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get nebiusCloudServiceQuotaCollectionInput() {
    return this._nebiusCloudServiceQuotaCollection.internalValue;
  }
}
export interface IntegrationNebiusCloudAccountSettingsMetricsConfig {
  /**
  * Tag-filter rules limiting metric collection to matching Kubernetes clusters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#cluster_filters IntegrationNebiusCloudAccount#cluster_filters}
  */
  readonly clusterFilters?: string[];
}

export function integrationNebiusCloudAccountSettingsMetricsConfigToTerraform(struct?: IntegrationNebiusCloudAccountSettingsMetricsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cluster_filters: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.clusterFilters),
  }
}


export function integrationNebiusCloudAccountSettingsMetricsConfigToHclTerraform(struct?: IntegrationNebiusCloudAccountSettingsMetricsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cluster_filters: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.clusterFilters),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountSettingsMetricsConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._clusterFilters !== undefined) {
      hasAnyValues = true;
      internalValueResult.clusterFilters = this._clusterFilters;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountSettingsMetricsConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._clusterFilters = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._clusterFilters = value.clusterFilters;
    }
  }

  // cluster_filters - computed: true, optional: true, required: false
  private _clusterFilters?: string[]; 
  public get clusterFilters() {
    return this.getListAttribute('cluster_filters');
  }
  public set clusterFilters(value: string[]) {
    this._clusterFilters = value;
  }
  public resetClusterFilters() {
    this._clusterFilters = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get clusterFiltersInput() {
    return this._clusterFilters;
  }
}
export interface IntegrationNebiusCloudAccountSettings {
  /**
  * Tags applied to all data collected from this Nebius Cloud account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#account_tags IntegrationNebiusCloudAccount#account_tags}
  */
  readonly accountTags?: string[];
  /**
  * Metric collection settings configured on the Nebius Cloud integration account. Absent or empty when no filters are configured.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#metrics_config IntegrationNebiusCloudAccount#metrics_config}
  */
  readonly metricsConfig?: IntegrationNebiusCloudAccountSettingsMetricsConfig;
  /**
  * ID of the Nebius tenant being monitored.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#tenant_id IntegrationNebiusCloudAccount#tenant_id}
  */
  readonly tenantId: string;
}

export function integrationNebiusCloudAccountSettingsToTerraform(struct?: IntegrationNebiusCloudAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    account_tags: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.accountTags),
    metrics_config: integrationNebiusCloudAccountSettingsMetricsConfigToTerraform(struct!.metricsConfig),
    tenant_id: cdktn.stringToTerraform(struct!.tenantId),
  }
}


export function integrationNebiusCloudAccountSettingsToHclTerraform(struct?: IntegrationNebiusCloudAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    account_tags: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.accountTags),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    metrics_config: {
      value: integrationNebiusCloudAccountSettingsMetricsConfigToHclTerraform(struct!.metricsConfig),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationNebiusCloudAccountSettingsMetricsConfig",
    },
    tenant_id: {
      value: cdktn.stringToHclTerraform(struct!.tenantId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationNebiusCloudAccountSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationNebiusCloudAccountSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accountTags !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountTags = this._accountTags;
    }
    if (this._metricsConfig?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.metricsConfig = this._metricsConfig?.internalValue;
    }
    if (this._tenantId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tenantId = this._tenantId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationNebiusCloudAccountSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accountTags = undefined;
      this._metricsConfig.internalValue = undefined;
      this._tenantId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accountTags = value.accountTags;
      this._metricsConfig.internalValue = value.metricsConfig;
      this._tenantId = value.tenantId;
    }
  }

  // account_tags - computed: true, optional: true, required: false
  private _accountTags?: string[]; 
  public get accountTags() {
    return this.getListAttribute('account_tags');
  }
  public set accountTags(value: string[]) {
    this._accountTags = value;
  }
  public resetAccountTags() {
    this._accountTags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get accountTagsInput() {
    return this._accountTags;
  }

  // metrics_config - computed: true, optional: true, required: false
  private _metricsConfig = new IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference(this, "metrics_config");
  public get metricsConfig() {
    return this._metricsConfig;
  }
  public putMetricsConfig(value: IntegrationNebiusCloudAccountSettingsMetricsConfig) {
    this._metricsConfig.internalValue = value;
  }
  public resetMetricsConfig() {
    this._metricsConfig.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get metricsConfigInput() {
    return this._metricsConfig.internalValue;
  }

  // tenant_id - computed: false, optional: false, required: true
  private _tenantId?: string; 
  public get tenantId() {
    return this.getStringAttribute('tenant_id');
  }
  public set tenantId(value: string) {
    this._tenantId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get tenantIdInput() {
    return this._tenantId;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account datadog_integration_nebius_cloud_account}
*/
export class IntegrationNebiusCloudAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_nebius_cloud_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationNebiusCloudAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationNebiusCloudAccount to import
  * @param importFromId The id of the existing IntegrationNebiusCloudAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationNebiusCloudAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_nebius_cloud_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account datadog_integration_nebius_cloud_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationNebiusCloudAccountConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationNebiusCloudAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_nebius_cloud_account',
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
    this._authentication.internalValue = config.authentication;
    this._dataflows.internalValue = config.dataflows;
    this._name = config.name;
    this._settings.internalValue = config.settings;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // authentication - computed: false, optional: false, required: true
  private _authentication = new IntegrationNebiusCloudAccountAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: IntegrationNebiusCloudAccountAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }

  // dataflows - computed: false, optional: true, required: false
  private _dataflows = new IntegrationNebiusCloudAccountDataflowsOutputReference(this, "dataflows");
  public get dataflows() {
    return this._dataflows;
  }
  public putDataflows(value: IntegrationNebiusCloudAccountDataflows) {
    this._dataflows.internalValue = value;
  }
  public resetDataflows() {
    this._dataflows.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dataflowsInput() {
    return this._dataflows.internalValue;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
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

  // settings - computed: false, optional: false, required: true
  private _settings = new IntegrationNebiusCloudAccountSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationNebiusCloudAccountSettings) {
    this._settings.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get settingsInput() {
    return this._settings.internalValue;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      authentication: integrationNebiusCloudAccountAuthenticationToTerraform(this._authentication.internalValue),
      dataflows: integrationNebiusCloudAccountDataflowsToTerraform(this._dataflows.internalValue),
      name: cdktn.stringToTerraform(this._name),
      settings: integrationNebiusCloudAccountSettingsToTerraform(this._settings.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      authentication: {
        value: integrationNebiusCloudAccountAuthenticationToHclTerraform(this._authentication.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationNebiusCloudAccountAuthentication",
      },
      dataflows: {
        value: integrationNebiusCloudAccountDataflowsToHclTerraform(this._dataflows.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationNebiusCloudAccountDataflows",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      settings: {
        value: integrationNebiusCloudAccountSettingsToHclTerraform(this._settings.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationNebiusCloudAccountSettings",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
