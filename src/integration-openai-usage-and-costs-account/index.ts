/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationOpenaiUsageAndCostsAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Authentication configured on the OpenAI Usage and Costs integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#authentication IntegrationOpenaiUsageAndCostsAccount#authentication}
  */
  readonly authentication: IntegrationOpenaiUsageAndCostsAccountAuthentication;
  /**
  * Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#dataflows IntegrationOpenaiUsageAndCostsAccount#dataflows}
  */
  readonly dataflows?: IntegrationOpenaiUsageAndCostsAccountDataflows;
  /**
  * Human-readable name of the OpenAI Usage and Costs integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#name IntegrationOpenaiUsageAndCostsAccount#name}
  */
  readonly name: string;
  /**
  * Settings configured on the OpenAI Usage and Costs integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#settings IntegrationOpenaiUsageAndCostsAccount#settings}
  */
  readonly settings: IntegrationOpenaiUsageAndCostsAccountSettings;
}
export interface IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth {
  /**
  * The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#auth_type IntegrationOpenaiUsageAndCostsAccount#auth_type}
  */
  readonly authType?: string;
  /**
  * An admin-scoped OpenAI API key. Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token IntegrationOpenaiUsageAndCostsAccount#token}
  */
  readonly token?: string;
  /**
  * An admin-scoped OpenAI API key. Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo IntegrationOpenaiUsageAndCostsAccount#token_wo}
  */
  readonly tokenWo?: string;
  /**
  * Version trigger for token_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo_version IntegrationOpenaiUsageAndCostsAccount#token_wo_version}
  */
  readonly tokenWoVersion?: string;
}

export function integrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthToTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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


export function integrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthToHclTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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

export class IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined) {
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
export interface IntegrationOpenaiUsageAndCostsAccountAuthentication {
  /**
  * The bearer token authentication method configured on the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#open_ai_usage_and_costs_integration_account_bearer_token_auth IntegrationOpenaiUsageAndCostsAccount#open_ai_usage_and_costs_integration_account_bearer_token_auth}
  */
  readonly openAiUsageAndCostsIntegrationAccountBearerTokenAuth?: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth;
}

export function integrationOpenaiUsageAndCostsAccountAuthenticationToTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    open_ai_usage_and_costs_integration_account_bearer_token_auth: integrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthToTerraform(struct!.openAiUsageAndCostsIntegrationAccountBearerTokenAuth),
  }
}


export function integrationOpenaiUsageAndCostsAccountAuthenticationToHclTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    open_ai_usage_and_costs_integration_account_bearer_token_auth: {
      value: integrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthToHclTerraform(struct!.openAiUsageAndCostsIntegrationAccountBearerTokenAuth),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiUsageAndCostsAccountAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._openAiUsageAndCostsIntegrationAccountBearerTokenAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openAiUsageAndCostsIntegrationAccountBearerTokenAuth = this._openAiUsageAndCostsIntegrationAccountBearerTokenAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiUsageAndCostsAccountAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._openAiUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._openAiUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue = value.openAiUsageAndCostsIntegrationAccountBearerTokenAuth;
    }
  }

  // open_ai_usage_and_costs_integration_account_bearer_token_auth - computed: false, optional: true, required: false
  private _openAiUsageAndCostsIntegrationAccountBearerTokenAuth = new IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(this, "open_ai_usage_and_costs_integration_account_bearer_token_auth");
  public get openAiUsageAndCostsIntegrationAccountBearerTokenAuth() {
    return this._openAiUsageAndCostsIntegrationAccountBearerTokenAuth;
  }
  public putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth(value: IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth) {
    this._openAiUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue = value;
  }
  public resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth() {
    this._openAiUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput() {
    return this._openAiUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue;
  }
}
export interface IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus {
}

export function integrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusToTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusToHclTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus | undefined) {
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
export interface IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#enabled IntegrationOpenaiUsageAndCostsAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataToTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataToHclTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData | cdktn.IResolvable): any {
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

export class IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData | cdktn.IResolvable | undefined) {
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
  private _status = new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus {
}

export function integrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusToTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusToHclTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus | undefined) {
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
export interface IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics {
}

export function integrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsToTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsToHclTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // enabled - computed: true, optional: false, required: false
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }

  // status - computed: true, optional: false, required: false
  private _status = new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationOpenaiUsageAndCostsAccountDataflows {
  /**
  * OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#openai_cloud_cost_data IntegrationOpenaiUsageAndCostsAccount#openai_cloud_cost_data}
  */
  readonly openaiCloudCostData?: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData;
}

export function integrationOpenaiUsageAndCostsAccountDataflowsToTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    openai_cloud_cost_data: integrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataToTerraform(struct!.openaiCloudCostData),
  }
}


export function integrationOpenaiUsageAndCostsAccountDataflowsToHclTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    openai_cloud_cost_data: {
      value: integrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataToHclTerraform(struct!.openaiCloudCostData),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiUsageAndCostsAccountDataflows | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._openaiCloudCostData?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiCloudCostData = this._openaiCloudCostData?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiUsageAndCostsAccountDataflows | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._openaiCloudCostData.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._openaiCloudCostData.internalValue = value.openaiCloudCostData;
    }
  }

  // openai_cloud_cost_data - computed: true, optional: true, required: false
  private _openaiCloudCostData = new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference(this, "openai_cloud_cost_data");
  public get openaiCloudCostData() {
    return this._openaiCloudCostData;
  }
  public putOpenaiCloudCostData(value: IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData) {
    this._openaiCloudCostData.internalValue = value;
  }
  public resetOpenaiCloudCostData() {
    this._openaiCloudCostData.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiCloudCostDataInput() {
    return this._openaiCloudCostData.internalValue;
  }

  // openai_usage_metrics - computed: true, optional: false, required: false
  private _openaiUsageMetrics = new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference(this, "openai_usage_metrics");
  public get openaiUsageMetrics() {
    return this._openaiUsageMetrics;
  }
}
export interface IntegrationOpenaiUsageAndCostsAccountSettings {
  /**
  * Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#custom_tags IntegrationOpenaiUsageAndCostsAccount#custom_tags}
  */
  readonly customTags?: string;
}

export function integrationOpenaiUsageAndCostsAccountSettingsToTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    custom_tags: cdktn.stringToTerraform(struct!.customTags),
  }
}


export function integrationOpenaiUsageAndCostsAccountSettingsToHclTerraform(struct?: IntegrationOpenaiUsageAndCostsAccountSettings | cdktn.IResolvable): any {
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

export class IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiUsageAndCostsAccountSettings | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationOpenaiUsageAndCostsAccountSettings | cdktn.IResolvable | undefined) {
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
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account datadog_integration_openai_usage_and_costs_account}
*/
export class IntegrationOpenaiUsageAndCostsAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_openai_usage_and_costs_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationOpenaiUsageAndCostsAccount to import
  * @param importFromId The id of the existing IntegrationOpenaiUsageAndCostsAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationOpenaiUsageAndCostsAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_openai_usage_and_costs_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account datadog_integration_openai_usage_and_costs_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationOpenaiUsageAndCostsAccountConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationOpenaiUsageAndCostsAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_openai_usage_and_costs_account',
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
  private _authentication = new IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: IntegrationOpenaiUsageAndCostsAccountAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }

  // dataflows - computed: true, optional: true, required: false
  private _dataflows = new IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference(this, "dataflows");
  public get dataflows() {
    return this._dataflows;
  }
  public putDataflows(value: IntegrationOpenaiUsageAndCostsAccountDataflows) {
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
  private _settings = new IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationOpenaiUsageAndCostsAccountSettings) {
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
      authentication: integrationOpenaiUsageAndCostsAccountAuthenticationToTerraform(this._authentication.internalValue),
      dataflows: integrationOpenaiUsageAndCostsAccountDataflowsToTerraform(this._dataflows.internalValue),
      name: cdktn.stringToTerraform(this._name),
      settings: integrationOpenaiUsageAndCostsAccountSettingsToTerraform(this._settings.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      authentication: {
        value: integrationOpenaiUsageAndCostsAccountAuthenticationToHclTerraform(this._authentication.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiUsageAndCostsAccountAuthentication",
      },
      dataflows: {
        value: integrationOpenaiUsageAndCostsAccountDataflowsToHclTerraform(this._dataflows.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiUsageAndCostsAccountDataflows",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      settings: {
        value: integrationOpenaiUsageAndCostsAccountSettingsToHclTerraform(this._settings.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiUsageAndCostsAccountSettings",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
