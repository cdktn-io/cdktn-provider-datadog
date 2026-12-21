/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationChatgptEnterpriseAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Authentication configured on the ChatGPT Enterprise integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#authentication IntegrationChatgptEnterpriseAccount#authentication}
  */
  readonly authentication: IntegrationChatgptEnterpriseAccountAuthentication;
  /**
  * Data Datadog collects from ChatGPT Enterprise, keyed by dataflow ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#dataflows IntegrationChatgptEnterpriseAccount#dataflows}
  */
  readonly dataflows?: IntegrationChatgptEnterpriseAccountDataflows;
  /**
  * Human-readable name of the ChatGPT Enterprise integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#name IntegrationChatgptEnterpriseAccount#name}
  */
  readonly name: string;
  /**
  * Settings configured on the ChatGPT Enterprise integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#settings IntegrationChatgptEnterpriseAccount#settings}
  */
  readonly settings: IntegrationChatgptEnterpriseAccountSettings;
}
export interface IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth {
  /**
  * The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#auth_type IntegrationChatgptEnterpriseAccount#auth_type}
  */
  readonly authType?: string;
  /**
  * ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**. Create it in the [OpenAI Admin Console](https://admin.openai.com/credentials?tab=admin-keys) of your ChatGPT Enterprise workspace, not in the API Platform admin-key console. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token IntegrationChatgptEnterpriseAccount#token}
  */
  readonly token?: string;
  /**
  * ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**. Create it in the [OpenAI Admin Console](https://admin.openai.com/credentials?tab=admin-keys) of your ChatGPT Enterprise workspace, not in the API Platform admin-key console. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token_wo IntegrationChatgptEnterpriseAccount#token_wo}
  */
  readonly tokenWo?: string;
  /**
  * Version trigger for token_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token_wo_version IntegrationChatgptEnterpriseAccount#token_wo_version}
  */
  readonly tokenWoVersion?: string;
}

export function integrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthToTerraform(struct?: IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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


export function integrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthToHclTerraform(struct?: IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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

export class IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined) {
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
export interface IntegrationChatgptEnterpriseAccountAuthentication {
  /**
  * The bearer token authentication method configured on the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chat_gpt_enterprise_integration_account_bearer_token_auth IntegrationChatgptEnterpriseAccount#chat_gpt_enterprise_integration_account_bearer_token_auth}
  */
  readonly chatGptEnterpriseIntegrationAccountBearerTokenAuth?: IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth;
}

export function integrationChatgptEnterpriseAccountAuthenticationToTerraform(struct?: IntegrationChatgptEnterpriseAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    chat_gpt_enterprise_integration_account_bearer_token_auth: integrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthToTerraform(struct!.chatGptEnterpriseIntegrationAccountBearerTokenAuth),
  }
}


export function integrationChatgptEnterpriseAccountAuthenticationToHclTerraform(struct?: IntegrationChatgptEnterpriseAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    chat_gpt_enterprise_integration_account_bearer_token_auth: {
      value: integrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthToHclTerraform(struct!.chatGptEnterpriseIntegrationAccountBearerTokenAuth),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationChatgptEnterpriseAccountAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationChatgptEnterpriseAccountAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._chatGptEnterpriseIntegrationAccountBearerTokenAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.chatGptEnterpriseIntegrationAccountBearerTokenAuth = this._chatGptEnterpriseIntegrationAccountBearerTokenAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationChatgptEnterpriseAccountAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._chatGptEnterpriseIntegrationAccountBearerTokenAuth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._chatGptEnterpriseIntegrationAccountBearerTokenAuth.internalValue = value.chatGptEnterpriseIntegrationAccountBearerTokenAuth;
    }
  }

  // chat_gpt_enterprise_integration_account_bearer_token_auth - computed: false, optional: true, required: false
  private _chatGptEnterpriseIntegrationAccountBearerTokenAuth = new IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference(this, "chat_gpt_enterprise_integration_account_bearer_token_auth");
  public get chatGptEnterpriseIntegrationAccountBearerTokenAuth() {
    return this._chatGptEnterpriseIntegrationAccountBearerTokenAuth;
  }
  public putChatGptEnterpriseIntegrationAccountBearerTokenAuth(value: IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth) {
    this._chatGptEnterpriseIntegrationAccountBearerTokenAuth.internalValue = value;
  }
  public resetChatGptEnterpriseIntegrationAccountBearerTokenAuth() {
    this._chatGptEnterpriseIntegrationAccountBearerTokenAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get chatGptEnterpriseIntegrationAccountBearerTokenAuthInput() {
    return this._chatGptEnterpriseIntegrationAccountBearerTokenAuth.internalValue;
  }
}
export interface IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus {
}

export function integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusToTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusToHclTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // health - computed: true, optional: false, required: false
  public get health() {
    return this.getStringAttribute('health');
  }

  // message - computed: true, optional: false, required: false
  public get message() {
    return this.getStringAttribute('message');
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }
}
export interface IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#enabled IntegrationChatgptEnterpriseAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleToTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleToHclTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole | cdktn.IResolvable): any {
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

export class IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole | cdktn.IResolvable | undefined) {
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

  // enabled - computed: true, optional: false, required: true
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // status - computed: true, optional: false, required: false
  private _status = new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus {
}

export function integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusToTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusToHclTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // health - computed: true, optional: false, required: false
  public get health() {
    return this.getStringAttribute('health');
  }

  // message - computed: true, optional: false, required: false
  public get message() {
    return this.getStringAttribute('message');
  }

  // updated_at - computed: true, optional: false, required: false
  public get updatedAt() {
    return this.getStringAttribute('updated_at');
  }
}
export interface IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#enabled IntegrationChatgptEnterpriseAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataToTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataToHclTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData | cdktn.IResolvable): any {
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

export class IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData | cdktn.IResolvable | undefined) {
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

  // status - computed: true, optional: false, required: false
  private _status = new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationChatgptEnterpriseAccountDataflows {
  /**
  * Activity, token consumption, credits, and estimated usage costs across ChatGPT Chat, ChatGPT Work, and Codex, shown in Agent Console with breakdowns by product, model, and user where OpenAI provides them.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chatgpt_enterprise_agent_console IntegrationChatgptEnterpriseAccount#chatgpt_enterprise_agent_console}
  */
  readonly chatgptEnterpriseAgentConsole?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole;
  /**
  * ChatGPT Enterprise costs from the OpenAI Costs API, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). These costs are excluded from Cloud Cost Management spend-monitored billing. Reported costs are estimates, not final invoice amounts.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chatgpt_enterprise_cloud_cost_data IntegrationChatgptEnterpriseAccount#chatgpt_enterprise_cloud_cost_data}
  */
  readonly chatgptEnterpriseCloudCostData?: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData;
}

export function integrationChatgptEnterpriseAccountDataflowsToTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    chatgpt_enterprise_agent_console: integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleToTerraform(struct!.chatgptEnterpriseAgentConsole),
    chatgpt_enterprise_cloud_cost_data: integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataToTerraform(struct!.chatgptEnterpriseCloudCostData),
  }
}


export function integrationChatgptEnterpriseAccountDataflowsToHclTerraform(struct?: IntegrationChatgptEnterpriseAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    chatgpt_enterprise_agent_console: {
      value: integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleToHclTerraform(struct!.chatgptEnterpriseAgentConsole),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole",
    },
    chatgpt_enterprise_cloud_cost_data: {
      value: integrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataToHclTerraform(struct!.chatgptEnterpriseCloudCostData),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationChatgptEnterpriseAccountDataflowsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationChatgptEnterpriseAccountDataflows | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._chatgptEnterpriseAgentConsole?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.chatgptEnterpriseAgentConsole = this._chatgptEnterpriseAgentConsole?.internalValue;
    }
    if (this._chatgptEnterpriseCloudCostData?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.chatgptEnterpriseCloudCostData = this._chatgptEnterpriseCloudCostData?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationChatgptEnterpriseAccountDataflows | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._chatgptEnterpriseAgentConsole.internalValue = undefined;
      this._chatgptEnterpriseCloudCostData.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._chatgptEnterpriseAgentConsole.internalValue = value.chatgptEnterpriseAgentConsole;
      this._chatgptEnterpriseCloudCostData.internalValue = value.chatgptEnterpriseCloudCostData;
    }
  }

  // chatgpt_enterprise_agent_console - computed: true, optional: true, required: false
  private _chatgptEnterpriseAgentConsole = new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference(this, "chatgpt_enterprise_agent_console");
  public get chatgptEnterpriseAgentConsole() {
    return this._chatgptEnterpriseAgentConsole;
  }
  public putChatgptEnterpriseAgentConsole(value: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole) {
    this._chatgptEnterpriseAgentConsole.internalValue = value;
  }
  public resetChatgptEnterpriseAgentConsole() {
    this._chatgptEnterpriseAgentConsole.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get chatgptEnterpriseAgentConsoleInput() {
    return this._chatgptEnterpriseAgentConsole.internalValue;
  }

  // chatgpt_enterprise_cloud_cost_data - computed: true, optional: true, required: false
  private _chatgptEnterpriseCloudCostData = new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference(this, "chatgpt_enterprise_cloud_cost_data");
  public get chatgptEnterpriseCloudCostData() {
    return this._chatgptEnterpriseCloudCostData;
  }
  public putChatgptEnterpriseCloudCostData(value: IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData) {
    this._chatgptEnterpriseCloudCostData.internalValue = value;
  }
  public resetChatgptEnterpriseCloudCostData() {
    this._chatgptEnterpriseCloudCostData.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get chatgptEnterpriseCloudCostDataInput() {
    return this._chatgptEnterpriseCloudCostData.internalValue;
  }
}
export interface IntegrationChatgptEnterpriseAccountSettings {
  /**
  * OpenAI API Platform organization ID (`org-...`) that the Costs API uses for your Enterprise usage. This is not the ChatGPT workspace UUID or your Datadog organization ID. A value that does not match `^org-[A-Za-z0-9]+$` is rejected with a `422` response.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#openai_org_id IntegrationChatgptEnterpriseAccount#openai_org_id}
  */
  readonly openaiOrgId: string;
}

export function integrationChatgptEnterpriseAccountSettingsToTerraform(struct?: IntegrationChatgptEnterpriseAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    openai_org_id: cdktn.stringToTerraform(struct!.openaiOrgId),
  }
}


export function integrationChatgptEnterpriseAccountSettingsToHclTerraform(struct?: IntegrationChatgptEnterpriseAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    openai_org_id: {
      value: cdktn.stringToHclTerraform(struct!.openaiOrgId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationChatgptEnterpriseAccountSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationChatgptEnterpriseAccountSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._openaiOrgId !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiOrgId = this._openaiOrgId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationChatgptEnterpriseAccountSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._openaiOrgId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._openaiOrgId = value.openaiOrgId;
    }
  }

  // openai_org_id - computed: false, optional: false, required: true
  private _openaiOrgId?: string; 
  public get openaiOrgId() {
    return this.getStringAttribute('openai_org_id');
  }
  public set openaiOrgId(value: string) {
    this._openaiOrgId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiOrgIdInput() {
    return this._openaiOrgId;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account datadog_integration_chatgpt_enterprise_account}
*/
export class IntegrationChatgptEnterpriseAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_chatgpt_enterprise_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationChatgptEnterpriseAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationChatgptEnterpriseAccount to import
  * @param importFromId The id of the existing IntegrationChatgptEnterpriseAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationChatgptEnterpriseAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_chatgpt_enterprise_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account datadog_integration_chatgpt_enterprise_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationChatgptEnterpriseAccountConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationChatgptEnterpriseAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_chatgpt_enterprise_account',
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
  private _authentication = new IntegrationChatgptEnterpriseAccountAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: IntegrationChatgptEnterpriseAccountAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }

  // dataflows - computed: true, optional: true, required: false
  private _dataflows = new IntegrationChatgptEnterpriseAccountDataflowsOutputReference(this, "dataflows");
  public get dataflows() {
    return this._dataflows;
  }
  public putDataflows(value: IntegrationChatgptEnterpriseAccountDataflows) {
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
  private _settings = new IntegrationChatgptEnterpriseAccountSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationChatgptEnterpriseAccountSettings) {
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
      authentication: integrationChatgptEnterpriseAccountAuthenticationToTerraform(this._authentication.internalValue),
      dataflows: integrationChatgptEnterpriseAccountDataflowsToTerraform(this._dataflows.internalValue),
      name: cdktn.stringToTerraform(this._name),
      settings: integrationChatgptEnterpriseAccountSettingsToTerraform(this._settings.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      authentication: {
        value: integrationChatgptEnterpriseAccountAuthenticationToHclTerraform(this._authentication.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationChatgptEnterpriseAccountAuthentication",
      },
      dataflows: {
        value: integrationChatgptEnterpriseAccountDataflowsToHclTerraform(this._dataflows.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationChatgptEnterpriseAccountDataflows",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      settings: {
        value: integrationChatgptEnterpriseAccountSettingsToHclTerraform(this._settings.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationChatgptEnterpriseAccountSettings",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
