/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationOpenaiModelInferenceAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Authentication configured on the OpenAI Model Inference integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#authentication IntegrationOpenaiModelInferenceAccount#authentication}
  */
  readonly authentication: IntegrationOpenaiModelInferenceAccountAuthentication;
  /**
  * Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#dataflows IntegrationOpenaiModelInferenceAccount#dataflows}
  */
  readonly dataflows?: IntegrationOpenaiModelInferenceAccountDataflows;
  /**
  * Human-readable name of the OpenAI Model Inference integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#name IntegrationOpenaiModelInferenceAccount#name}
  */
  readonly name: string;
  /**
  * Settings configured on the OpenAI Model Inference integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#settings IntegrationOpenaiModelInferenceAccount#settings}
  */
  readonly settings: IntegrationOpenaiModelInferenceAccountSettings;
}
export interface IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth {
  /**
  * The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#auth_type IntegrationOpenaiModelInferenceAccount#auth_type}
  */
  readonly authType?: string;
  /**
  * A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token IntegrationOpenaiModelInferenceAccount#token}
  */
  readonly token?: string;
  /**
  * A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo IntegrationOpenaiModelInferenceAccount#token_wo}
  */
  readonly tokenWo?: string;
  /**
  * Version trigger for token_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo_version IntegrationOpenaiModelInferenceAccount#token_wo_version}
  */
  readonly tokenWoVersion?: string;
}

export function integrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthToTerraform(struct?: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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


export function integrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthToHclTerraform(struct?: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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

export class IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined) {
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
export interface IntegrationOpenaiModelInferenceAccountAuthentication {
  /**
  * The bearer token authentication method configured on the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#open_ai_model_inference_integration_account_bearer_token_auth IntegrationOpenaiModelInferenceAccount#open_ai_model_inference_integration_account_bearer_token_auth}
  */
  readonly openAiModelInferenceIntegrationAccountBearerTokenAuth?: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth;
}

export function integrationOpenaiModelInferenceAccountAuthenticationToTerraform(struct?: IntegrationOpenaiModelInferenceAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    open_ai_model_inference_integration_account_bearer_token_auth: integrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthToTerraform(struct!.openAiModelInferenceIntegrationAccountBearerTokenAuth),
  }
}


export function integrationOpenaiModelInferenceAccountAuthenticationToHclTerraform(struct?: IntegrationOpenaiModelInferenceAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    open_ai_model_inference_integration_account_bearer_token_auth: {
      value: integrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthToHclTerraform(struct!.openAiModelInferenceIntegrationAccountBearerTokenAuth),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiModelInferenceAccountAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._openAiModelInferenceIntegrationAccountBearerTokenAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openAiModelInferenceIntegrationAccountBearerTokenAuth = this._openAiModelInferenceIntegrationAccountBearerTokenAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiModelInferenceAccountAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._openAiModelInferenceIntegrationAccountBearerTokenAuth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._openAiModelInferenceIntegrationAccountBearerTokenAuth.internalValue = value.openAiModelInferenceIntegrationAccountBearerTokenAuth;
    }
  }

  // open_ai_model_inference_integration_account_bearer_token_auth - computed: false, optional: true, required: false
  private _openAiModelInferenceIntegrationAccountBearerTokenAuth = new IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference(this, "open_ai_model_inference_integration_account_bearer_token_auth");
  public get openAiModelInferenceIntegrationAccountBearerTokenAuth() {
    return this._openAiModelInferenceIntegrationAccountBearerTokenAuth;
  }
  public putOpenAiModelInferenceIntegrationAccountBearerTokenAuth(value: IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth) {
    this._openAiModelInferenceIntegrationAccountBearerTokenAuth.internalValue = value;
  }
  public resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth() {
    this._openAiModelInferenceIntegrationAccountBearerTokenAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openAiModelInferenceIntegrationAccountBearerTokenAuthInput() {
    return this._openAiModelInferenceIntegrationAccountBearerTokenAuth.internalValue;
  }
}
export interface IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus {
}

export function integrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusToTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusToHclTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus | undefined) {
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
export interface IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsToTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsToHclTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions | cdktn.IResolvable): any {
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

export class IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions | cdktn.IResolvable | undefined) {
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
  private _status = new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus {
}

export function integrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusToTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusToHclTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus | undefined) {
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
export interface IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataToTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataToHclTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData | cdktn.IResolvable): any {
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

export class IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData | cdktn.IResolvable | undefined) {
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
  private _status = new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationOpenaiModelInferenceAccountDataflows {
  /**
  * Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_llm_completions IntegrationOpenaiModelInferenceAccount#openai_llm_completions}
  */
  readonly openaiLlmCompletions?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions;
  /**
  * Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_project_cloud_cost_data IntegrationOpenaiModelInferenceAccount#openai_project_cloud_cost_data}
  */
  readonly openaiProjectCloudCostData?: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData;
}

export function integrationOpenaiModelInferenceAccountDataflowsToTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    openai_llm_completions: integrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsToTerraform(struct!.openaiLlmCompletions),
    openai_project_cloud_cost_data: integrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataToTerraform(struct!.openaiProjectCloudCostData),
  }
}


export function integrationOpenaiModelInferenceAccountDataflowsToHclTerraform(struct?: IntegrationOpenaiModelInferenceAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    openai_llm_completions: {
      value: integrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsToHclTerraform(struct!.openaiLlmCompletions),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions",
    },
    openai_project_cloud_cost_data: {
      value: integrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataToHclTerraform(struct!.openaiProjectCloudCostData),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationOpenaiModelInferenceAccountDataflowsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiModelInferenceAccountDataflows | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._openaiLlmCompletions?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiLlmCompletions = this._openaiLlmCompletions?.internalValue;
    }
    if (this._openaiProjectCloudCostData?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiProjectCloudCostData = this._openaiProjectCloudCostData?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiModelInferenceAccountDataflows | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._openaiLlmCompletions.internalValue = undefined;
      this._openaiProjectCloudCostData.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._openaiLlmCompletions.internalValue = value.openaiLlmCompletions;
      this._openaiProjectCloudCostData.internalValue = value.openaiProjectCloudCostData;
    }
  }

  // openai_llm_completions - computed: true, optional: true, required: false
  private _openaiLlmCompletions = new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference(this, "openai_llm_completions");
  public get openaiLlmCompletions() {
    return this._openaiLlmCompletions;
  }
  public putOpenaiLlmCompletions(value: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions) {
    this._openaiLlmCompletions.internalValue = value;
  }
  public resetOpenaiLlmCompletions() {
    this._openaiLlmCompletions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiLlmCompletionsInput() {
    return this._openaiLlmCompletions.internalValue;
  }

  // openai_project_cloud_cost_data - computed: true, optional: true, required: false
  private _openaiProjectCloudCostData = new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference(this, "openai_project_cloud_cost_data");
  public get openaiProjectCloudCostData() {
    return this._openaiProjectCloudCostData;
  }
  public putOpenaiProjectCloudCostData(value: IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData) {
    this._openaiProjectCloudCostData.internalValue = value;
  }
  public resetOpenaiProjectCloudCostData() {
    this._openaiProjectCloudCostData.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiProjectCloudCostDataInput() {
    return this._openaiProjectCloudCostData.internalValue;
  }
}
export interface IntegrationOpenaiModelInferenceAccountSettings {
  /**
  * Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#custom_tags IntegrationOpenaiModelInferenceAccount#custom_tags}
  */
  readonly customTags?: string;
}

export function integrationOpenaiModelInferenceAccountSettingsToTerraform(struct?: IntegrationOpenaiModelInferenceAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    custom_tags: cdktn.stringToTerraform(struct!.customTags),
  }
}


export function integrationOpenaiModelInferenceAccountSettingsToHclTerraform(struct?: IntegrationOpenaiModelInferenceAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    custom_tags: {
      value: cdktn.stringToHclTerraform(struct!.customTags),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationOpenaiModelInferenceAccountSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiModelInferenceAccountSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._customTags !== undefined) {
      hasAnyValues = true;
      internalValueResult.customTags = this._customTags;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiModelInferenceAccountSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._customTags = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._customTags = value.customTags;
    }
  }

  // custom_tags - computed: true, optional: true, required: false
  private _customTags?: string; 
  public get customTags() {
    return this.getStringAttribute('custom_tags');
  }
  public set customTags(value: string) {
    this._customTags = value;
  }
  public resetCustomTags() {
    this._customTags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get customTagsInput() {
    return this._customTags;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account datadog_integration_openai_model_inference_account}
*/
export class IntegrationOpenaiModelInferenceAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_openai_model_inference_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationOpenaiModelInferenceAccount to import
  * @param importFromId The id of the existing IntegrationOpenaiModelInferenceAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationOpenaiModelInferenceAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_openai_model_inference_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account datadog_integration_openai_model_inference_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationOpenaiModelInferenceAccountConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationOpenaiModelInferenceAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_openai_model_inference_account',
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
  private _authentication = new IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: IntegrationOpenaiModelInferenceAccountAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }

  // dataflows - computed: true, optional: true, required: false
  private _dataflows = new IntegrationOpenaiModelInferenceAccountDataflowsOutputReference(this, "dataflows");
  public get dataflows() {
    return this._dataflows;
  }
  public putDataflows(value: IntegrationOpenaiModelInferenceAccountDataflows) {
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
  private _settings = new IntegrationOpenaiModelInferenceAccountSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationOpenaiModelInferenceAccountSettings) {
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
      authentication: integrationOpenaiModelInferenceAccountAuthenticationToTerraform(this._authentication.internalValue),
      dataflows: integrationOpenaiModelInferenceAccountDataflowsToTerraform(this._dataflows.internalValue),
      name: cdktn.stringToTerraform(this._name),
      settings: integrationOpenaiModelInferenceAccountSettingsToTerraform(this._settings.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      authentication: {
        value: integrationOpenaiModelInferenceAccountAuthenticationToHclTerraform(this._authentication.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiModelInferenceAccountAuthentication",
      },
      dataflows: {
        value: integrationOpenaiModelInferenceAccountDataflowsToHclTerraform(this._dataflows.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiModelInferenceAccountDataflows",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      settings: {
        value: integrationOpenaiModelInferenceAccountSettingsToHclTerraform(this._settings.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiModelInferenceAccountSettings",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
