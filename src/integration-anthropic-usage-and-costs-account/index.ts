/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationAnthropicUsageAndCostsAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Authentication configured on the Anthropic Usage and Costs integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#authentication IntegrationAnthropicUsageAndCostsAccount#authentication}
  */
  readonly authentication: IntegrationAnthropicUsageAndCostsAccountAuthentication;
  /**
  * Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#dataflows IntegrationAnthropicUsageAndCostsAccount#dataflows}
  */
  readonly dataflows?: IntegrationAnthropicUsageAndCostsAccountDataflows;
  /**
  * Human-readable name of the Anthropic Usage and Costs integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#name IntegrationAnthropicUsageAndCostsAccount#name}
  */
  readonly name: string;
}
export interface IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth {
  /**
  * The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#auth_type IntegrationAnthropicUsageAndCostsAccount#auth_type}
  */
  readonly authType?: string;
  /**
  * Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token IntegrationAnthropicUsageAndCostsAccount#token}
  */
  readonly token?: string;
  /**
  * Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo IntegrationAnthropicUsageAndCostsAccount#token_wo}
  */
  readonly tokenWo?: string;
  /**
  * Version trigger for token_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo_version IntegrationAnthropicUsageAndCostsAccount#token_wo_version}
  */
  readonly tokenWoVersion?: string;
}

export function integrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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


export function integrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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

export class IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined) {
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
export interface IntegrationAnthropicUsageAndCostsAccountAuthentication {
  /**
  * The bearer token authentication method configured on the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_usage_and_costs_integration_account_bearer_token_auth IntegrationAnthropicUsageAndCostsAccount#anthropic_usage_and_costs_integration_account_bearer_token_auth}
  */
  readonly anthropicUsageAndCostsIntegrationAccountBearerTokenAuth?: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth;
}

export function integrationAnthropicUsageAndCostsAccountAuthenticationToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    anthropic_usage_and_costs_integration_account_bearer_token_auth: integrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthToTerraform(struct!.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth),
  }
}


export function integrationAnthropicUsageAndCostsAccountAuthenticationToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    anthropic_usage_and_costs_integration_account_bearer_token_auth: {
      value: integrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthToHclTerraform(struct!.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._anthropicUsageAndCostsIntegrationAccountBearerTokenAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth = this._anthropicUsageAndCostsIntegrationAccountBearerTokenAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._anthropicUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._anthropicUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue = value.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth;
    }
  }

  // anthropic_usage_and_costs_integration_account_bearer_token_auth - computed: false, optional: true, required: false
  private _anthropicUsageAndCostsIntegrationAccountBearerTokenAuth = new IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(this, "anthropic_usage_and_costs_integration_account_bearer_token_auth");
  public get anthropicUsageAndCostsIntegrationAccountBearerTokenAuth() {
    return this._anthropicUsageAndCostsIntegrationAccountBearerTokenAuth;
  }
  public putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth(value: IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth) {
    this._anthropicUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue = value;
  }
  public resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth() {
    this._anthropicUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput() {
    return this._anthropicUsageAndCostsIntegrationAccountBearerTokenAuth.internalValue;
  }
}
export interface IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus {
}

export function integrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus | undefined) {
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
export interface IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#enabled IntegrationAnthropicUsageAndCostsAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics | cdktn.IResolvable): any {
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

export class IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics | cdktn.IResolvable | undefined) {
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
  private _status = new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus {
}

export function integrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus | undefined) {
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
export interface IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics {
}

export function integrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics | undefined) {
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
  private _status = new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus {
}

export function integrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus | undefined) {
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
export interface IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics {
}

export function integrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics | undefined) {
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
  private _status = new IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationAnthropicUsageAndCostsAccountDataflows {
  /**
  * Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_cloud_cost_metrics IntegrationAnthropicUsageAndCostsAccount#anthropic_cloud_cost_metrics}
  */
  readonly anthropicCloudCostMetrics?: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics;
}

export function integrationAnthropicUsageAndCostsAccountDataflowsToTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    anthropic_cloud_cost_metrics: integrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsToTerraform(struct!.anthropicCloudCostMetrics),
  }
}


export function integrationAnthropicUsageAndCostsAccountDataflowsToHclTerraform(struct?: IntegrationAnthropicUsageAndCostsAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    anthropic_cloud_cost_metrics: {
      value: integrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsToHclTerraform(struct!.anthropicCloudCostMetrics),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationAnthropicUsageAndCostsAccountDataflows | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._anthropicCloudCostMetrics?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.anthropicCloudCostMetrics = this._anthropicCloudCostMetrics?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationAnthropicUsageAndCostsAccountDataflows | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._anthropicCloudCostMetrics.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._anthropicCloudCostMetrics.internalValue = value.anthropicCloudCostMetrics;
    }
  }

  // anthropic_cloud_cost_metrics - computed: true, optional: true, required: false
  private _anthropicCloudCostMetrics = new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference(this, "anthropic_cloud_cost_metrics");
  public get anthropicCloudCostMetrics() {
    return this._anthropicCloudCostMetrics;
  }
  public putAnthropicCloudCostMetrics(value: IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics) {
    this._anthropicCloudCostMetrics.internalValue = value;
  }
  public resetAnthropicCloudCostMetrics() {
    this._anthropicCloudCostMetrics.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get anthropicCloudCostMetricsInput() {
    return this._anthropicCloudCostMetrics.internalValue;
  }

  // anthropic_usage_metrics - computed: true, optional: false, required: false
  private _anthropicUsageMetrics = new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference(this, "anthropic_usage_metrics");
  public get anthropicUsageMetrics() {
    return this._anthropicUsageMetrics;
  }

  // claude_daily_usage_dora_metrics - computed: true, optional: false, required: false
  private _claudeDailyUsageDoraMetrics = new IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference(this, "claude_daily_usage_dora_metrics");
  public get claudeDailyUsageDoraMetrics() {
    return this._claudeDailyUsageDoraMetrics;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account datadog_integration_anthropic_usage_and_costs_account}
*/
export class IntegrationAnthropicUsageAndCostsAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_anthropic_usage_and_costs_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationAnthropicUsageAndCostsAccount to import
  * @param importFromId The id of the existing IntegrationAnthropicUsageAndCostsAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationAnthropicUsageAndCostsAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_anthropic_usage_and_costs_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account datadog_integration_anthropic_usage_and_costs_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationAnthropicUsageAndCostsAccountConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationAnthropicUsageAndCostsAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_anthropic_usage_and_costs_account',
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
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // authentication - computed: false, optional: false, required: true
  private _authentication = new IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: IntegrationAnthropicUsageAndCostsAccountAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }

  // dataflows - computed: true, optional: true, required: false
  private _dataflows = new IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference(this, "dataflows");
  public get dataflows() {
    return this._dataflows;
  }
  public putDataflows(value: IntegrationAnthropicUsageAndCostsAccountDataflows) {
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

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      authentication: integrationAnthropicUsageAndCostsAccountAuthenticationToTerraform(this._authentication.internalValue),
      dataflows: integrationAnthropicUsageAndCostsAccountDataflowsToTerraform(this._dataflows.internalValue),
      name: cdktn.stringToTerraform(this._name),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      authentication: {
        value: integrationAnthropicUsageAndCostsAccountAuthenticationToHclTerraform(this._authentication.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationAnthropicUsageAndCostsAccountAuthentication",
      },
      dataflows: {
        value: integrationAnthropicUsageAndCostsAccountDataflowsToHclTerraform(this._dataflows.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationAnthropicUsageAndCostsAccountDataflows",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
