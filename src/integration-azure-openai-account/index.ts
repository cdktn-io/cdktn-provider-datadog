/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationAzureOpenaiAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Authentication configured on the Azure OpenAI integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#authentication IntegrationAzureOpenaiAccount#authentication}
  */
  readonly authentication: IntegrationAzureOpenaiAccountAuthentication;
  /**
  * Human-readable name of the Azure OpenAI integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#name IntegrationAzureOpenaiAccount#name}
  */
  readonly name: string;
  /**
  * Settings configured on the Azure OpenAI integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#settings IntegrationAzureOpenaiAccount#settings}
  */
  readonly settings: IntegrationAzureOpenaiAccountSettings;
}
export interface IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth {
  /**
  * The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#auth_type IntegrationAzureOpenaiAccount#auth_type}
  */
  readonly authType?: string;
  /**
  * Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token IntegrationAzureOpenaiAccount#token}
  */
  readonly token?: string;
  /**
  * Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo IntegrationAzureOpenaiAccount#token_wo}
  */
  readonly tokenWo?: string;
  /**
  * Version trigger for token_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo_version IntegrationAzureOpenaiAccount#token_wo_version}
  */
  readonly tokenWoVersion?: string;
}

export function integrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthToTerraform(struct?: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    auth_type: cdktn.stringToTerraform(struct!.authType),
    token: cdktn.stringToTerraform(struct!.token),
    token_wo: cdktn.stringToTerraform(struct!.tokenWo),
    token_wo_version: cdktn.stringToTerraform(struct!.tokenWoVersion),
  }
}


export function integrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthToHclTerraform(struct?: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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
    token: {
      value: cdktn.stringToHclTerraform(struct!.token),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_wo: {
      value: cdktn.stringToHclTerraform(struct!.tokenWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    token_wo_version: {
      value: cdktn.stringToHclTerraform(struct!.tokenWoVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._authType !== undefined) {
      hasAnyValues = true;
      internalValueResult.authType = this._authType;
    }
    if (this._token !== undefined) {
      hasAnyValues = true;
      internalValueResult.token = this._token;
    }
    if (this._tokenWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenWo = this._tokenWo;
    }
    if (this._tokenWoVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenWoVersion = this._tokenWoVersion;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._authType = undefined;
      this._token = undefined;
      this._tokenWo = undefined;
      this._tokenWoVersion = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._authType = value.authType;
      this._token = value.token;
      this._tokenWo = value.tokenWo;
      this._tokenWoVersion = value.tokenWoVersion;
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

  // token - computed: false, optional: true, required: false
  private _token?: string; 
  public get token() {
    return this.getStringAttribute('token');
  }
  public set token(value: string) {
    this._token = value;
  }
  public resetToken() {
    this._token = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenInput() {
    return this._token;
  }

  // token_wo - computed: false, optional: true, required: false
  private _tokenWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get tokenWo() {
    return this.getStringAttribute('token_wo');
  }
  public set tokenWo(value: string) {
    this._tokenWo = value;
  }
  public resetTokenWo() {
    this._tokenWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenWoInput() {
    return this._tokenWo;
  }

  // token_wo_version - computed: false, optional: true, required: false
  private _tokenWoVersion?: string; 
  public get tokenWoVersion() {
    return this.getStringAttribute('token_wo_version');
  }
  public set tokenWoVersion(value: string) {
    this._tokenWoVersion = value;
  }
  public resetTokenWoVersion() {
    this._tokenWoVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenWoVersionInput() {
    return this._tokenWoVersion;
  }
}
export interface IntegrationAzureOpenaiAccountAuthentication {
  /**
  * The bearer token authentication method configured on the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#azure_open_ai_integration_account_bearer_token_auth IntegrationAzureOpenaiAccount#azure_open_ai_integration_account_bearer_token_auth}
  */
  readonly azureOpenAiIntegrationAccountBearerTokenAuth?: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth;
}

export function integrationAzureOpenaiAccountAuthenticationToTerraform(struct?: IntegrationAzureOpenaiAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    azure_open_ai_integration_account_bearer_token_auth: integrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthToTerraform(struct!.azureOpenAiIntegrationAccountBearerTokenAuth),
  }
}


export function integrationAzureOpenaiAccountAuthenticationToHclTerraform(struct?: IntegrationAzureOpenaiAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    azure_open_ai_integration_account_bearer_token_auth: {
      value: integrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthToHclTerraform(struct!.azureOpenAiIntegrationAccountBearerTokenAuth),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationAzureOpenaiAccountAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAzureOpenaiAccountAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._azureOpenAiIntegrationAccountBearerTokenAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.azureOpenAiIntegrationAccountBearerTokenAuth = this._azureOpenAiIntegrationAccountBearerTokenAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAzureOpenaiAccountAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._azureOpenAiIntegrationAccountBearerTokenAuth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._azureOpenAiIntegrationAccountBearerTokenAuth.internalValue = value.azureOpenAiIntegrationAccountBearerTokenAuth;
    }
  }

  // azure_open_ai_integration_account_bearer_token_auth - computed: false, optional: true, required: false
  private _azureOpenAiIntegrationAccountBearerTokenAuth = new IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference(this, "azure_open_ai_integration_account_bearer_token_auth");
  public get azureOpenAiIntegrationAccountBearerTokenAuth() {
    return this._azureOpenAiIntegrationAccountBearerTokenAuth;
  }
  public putAzureOpenAiIntegrationAccountBearerTokenAuth(value: IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth) {
    this._azureOpenAiIntegrationAccountBearerTokenAuth.internalValue = value;
  }
  public resetAzureOpenAiIntegrationAccountBearerTokenAuth() {
    this._azureOpenAiIntegrationAccountBearerTokenAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get azureOpenAiIntegrationAccountBearerTokenAuthInput() {
    return this._azureOpenAiIntegrationAccountBearerTokenAuth.internalValue;
  }
}
export interface IntegrationAzureOpenaiAccountSettings {
  /**
  * Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#deployment_id IntegrationAzureOpenaiAccount#deployment_id}
  */
  readonly deploymentId: string;
  /**
  * Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#model_version IntegrationAzureOpenaiAccount#model_version}
  */
  readonly modelVersion: string;
  /**
  * Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#resource_id IntegrationAzureOpenaiAccount#resource_id}
  */
  readonly resourceId: string;
}

export function integrationAzureOpenaiAccountSettingsToTerraform(struct?: IntegrationAzureOpenaiAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    deployment_id: cdktn.stringToTerraform(struct!.deploymentId),
    model_version: cdktn.stringToTerraform(struct!.modelVersion),
    resource_id: cdktn.stringToTerraform(struct!.resourceId),
  }
}


export function integrationAzureOpenaiAccountSettingsToHclTerraform(struct?: IntegrationAzureOpenaiAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    deployment_id: {
      value: cdktn.stringToHclTerraform(struct!.deploymentId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    model_version: {
      value: cdktn.stringToHclTerraform(struct!.modelVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    resource_id: {
      value: cdktn.stringToHclTerraform(struct!.resourceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationAzureOpenaiAccountSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAzureOpenaiAccountSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._deploymentId !== undefined) {
      hasAnyValues = true;
      internalValueResult.deploymentId = this._deploymentId;
    }
    if (this._modelVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.modelVersion = this._modelVersion;
    }
    if (this._resourceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.resourceId = this._resourceId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAzureOpenaiAccountSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._deploymentId = undefined;
      this._modelVersion = undefined;
      this._resourceId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._deploymentId = value.deploymentId;
      this._modelVersion = value.modelVersion;
      this._resourceId = value.resourceId;
    }
  }

  // deployment_id - computed: false, optional: false, required: true
  private _deploymentId?: string; 
  public get deploymentId() {
    return this.getStringAttribute('deployment_id');
  }
  public set deploymentId(value: string) {
    this._deploymentId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get deploymentIdInput() {
    return this._deploymentId;
  }

  // model_version - computed: false, optional: false, required: true
  private _modelVersion?: string; 
  public get modelVersion() {
    return this.getStringAttribute('model_version');
  }
  public set modelVersion(value: string) {
    this._modelVersion = value;
  }
  // Temporarily expose input value. Use with caution.
  public get modelVersionInput() {
    return this._modelVersion;
  }

  // resource_id - computed: false, optional: false, required: true
  private _resourceId?: string; 
  public get resourceId() {
    return this.getStringAttribute('resource_id');
  }
  public set resourceId(value: string) {
    this._resourceId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get resourceIdInput() {
    return this._resourceId;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account datadog_integration_azure_openai_account}
*/
export class IntegrationAzureOpenaiAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_azure_openai_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationAzureOpenaiAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationAzureOpenaiAccount to import
  * @param importFromId The id of the existing IntegrationAzureOpenaiAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationAzureOpenaiAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_azure_openai_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account datadog_integration_azure_openai_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationAzureOpenaiAccountConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationAzureOpenaiAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_azure_openai_account',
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
    this._authentication.internalValue = config.authentication;
    this._name = config.name;
    this._settings.internalValue = config.settings;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // authentication - computed: false, optional: false, required: true
  private _authentication = new IntegrationAzureOpenaiAccountAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: IntegrationAzureOpenaiAccountAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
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
  private _settings = new IntegrationAzureOpenaiAccountSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationAzureOpenaiAccountSettings) {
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
      authentication: integrationAzureOpenaiAccountAuthenticationToTerraform(this._authentication.internalValue),
      name: cdktn.stringToTerraform(this._name),
      settings: integrationAzureOpenaiAccountSettingsToTerraform(this._settings.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      authentication: {
        value: integrationAzureOpenaiAccountAuthenticationToHclTerraform(this._authentication.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationAzureOpenaiAccountAuthentication",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      settings: {
        value: integrationAzureOpenaiAccountSettingsToHclTerraform(this._settings.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationAzureOpenaiAccountSettings",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
