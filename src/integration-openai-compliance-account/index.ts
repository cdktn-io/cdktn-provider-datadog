/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationOpenaiComplianceAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Authentication configured on the OpenAI Compliance integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#authentication IntegrationOpenaiComplianceAccount#authentication}
  */
  readonly authentication: IntegrationOpenaiComplianceAccountAuthentication;
  /**
  * Data Datadog collects from OpenAI Compliance, keyed by dataflow ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#dataflows IntegrationOpenaiComplianceAccount#dataflows}
  */
  readonly dataflows?: IntegrationOpenaiComplianceAccountDataflows;
  /**
  * Human-readable name of the OpenAI Compliance integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#name IntegrationOpenaiComplianceAccount#name}
  */
  readonly name: string;
  /**
  * Settings configured on the OpenAI Compliance integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#settings IntegrationOpenaiComplianceAccount#settings}
  */
  readonly settings: IntegrationOpenaiComplianceAccountSettings;
}
export interface IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth {
  /**
  * The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#auth_type IntegrationOpenaiComplianceAccount#auth_type}
  */
  readonly authType?: string;
  /**
  * Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token IntegrationOpenaiComplianceAccount#token}
  */
  readonly token?: string;
  /**
  * Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo IntegrationOpenaiComplianceAccount#token_wo}
  */
  readonly tokenWo?: string;
  /**
  * Version trigger for token_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo_version IntegrationOpenaiComplianceAccount#token_wo_version}
  */
  readonly tokenWoVersion?: string;
}

export function integrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthToTerraform(struct?: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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


export function integrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthToHclTerraform(struct?: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth | cdktn.IResolvable): any {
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

export class IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth | cdktn.IResolvable | undefined) {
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
export interface IntegrationOpenaiComplianceAccountAuthentication {
  /**
  * The bearer token authentication method configured on the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#open_ai_compliance_integration_account_bearer_token_auth IntegrationOpenaiComplianceAccount#open_ai_compliance_integration_account_bearer_token_auth}
  */
  readonly openAiComplianceIntegrationAccountBearerTokenAuth?: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth;
}

export function integrationOpenaiComplianceAccountAuthenticationToTerraform(struct?: IntegrationOpenaiComplianceAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    open_ai_compliance_integration_account_bearer_token_auth: integrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthToTerraform(struct!.openAiComplianceIntegrationAccountBearerTokenAuth),
  }
}


export function integrationOpenaiComplianceAccountAuthenticationToHclTerraform(struct?: IntegrationOpenaiComplianceAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    open_ai_compliance_integration_account_bearer_token_auth: {
      value: integrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthToHclTerraform(struct!.openAiComplianceIntegrationAccountBearerTokenAuth),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationOpenaiComplianceAccountAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiComplianceAccountAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._openAiComplianceIntegrationAccountBearerTokenAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openAiComplianceIntegrationAccountBearerTokenAuth = this._openAiComplianceIntegrationAccountBearerTokenAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiComplianceAccountAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._openAiComplianceIntegrationAccountBearerTokenAuth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._openAiComplianceIntegrationAccountBearerTokenAuth.internalValue = value.openAiComplianceIntegrationAccountBearerTokenAuth;
    }
  }

  // open_ai_compliance_integration_account_bearer_token_auth - computed: false, optional: true, required: false
  private _openAiComplianceIntegrationAccountBearerTokenAuth = new IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference(this, "open_ai_compliance_integration_account_bearer_token_auth");
  public get openAiComplianceIntegrationAccountBearerTokenAuth() {
    return this._openAiComplianceIntegrationAccountBearerTokenAuth;
  }
  public putOpenAiComplianceIntegrationAccountBearerTokenAuth(value: IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth) {
    this._openAiComplianceIntegrationAccountBearerTokenAuth.internalValue = value;
  }
  public resetOpenAiComplianceIntegrationAccountBearerTokenAuth() {
    this._openAiComplianceIntegrationAccountBearerTokenAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openAiComplianceIntegrationAccountBearerTokenAuthInput() {
    return this._openAiComplianceIntegrationAccountBearerTokenAuth.internalValue;
  }
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus {
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatusToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatusToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled IntegrationOpenaiComplianceAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus {
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatusToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatusToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled IntegrationOpenaiComplianceAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus {
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus | undefined) {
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
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled IntegrationOpenaiComplianceAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs | cdktn.IResolvable): any {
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

export class IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs | cdktn.IResolvable | undefined) {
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
  private _status = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference(this, "status");
  public get status() {
    return this._status;
  }
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus {
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatusToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatusToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled IntegrationOpenaiComplianceAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus {
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatusToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatusToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled IntegrationOpenaiComplianceAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus {
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatusToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatusToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled IntegrationOpenaiComplianceAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus {
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatusToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatusToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled IntegrationOpenaiComplianceAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus {
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatusToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatusToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages {
  /**
  * Whether Datadog collects this data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled IntegrationOpenaiComplianceAccount#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct);
}

export function integrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages | cdktn.IResolvable): any {
  return integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct);
}
export interface IntegrationOpenaiComplianceAccountDataflows {
  /**
  * ChatGPT conversation messages, shown in Agent Console. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_agent_console IntegrationOpenaiComplianceAccount#openai_compliance_agent_console}
  */
  readonly openaiComplianceAgentConsole?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole;
  /**
  * Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_auth_logs IntegrationOpenaiComplianceAccount#openai_compliance_app_auth_logs}
  */
  readonly openaiComplianceAppAuthLogs?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs;
  /**
  * Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_logs IntegrationOpenaiComplianceAccount#openai_compliance_app_logs}
  */
  readonly openaiComplianceAppLogs?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs;
  /**
  * Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_audit_logs IntegrationOpenaiComplianceAccount#openai_compliance_audit_logs}
  */
  readonly openaiComplianceAuditLogs?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs;
  /**
  * User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_auth_logs IntegrationOpenaiComplianceAccount#openai_compliance_auth_logs}
  */
  readonly openaiComplianceAuthLogs?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs;
  /**
  * Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_logs IntegrationOpenaiComplianceAccount#openai_compliance_codex_logs}
  */
  readonly openaiComplianceCodexLogs?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs;
  /**
  * Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_security_logs IntegrationOpenaiComplianceAccount#openai_compliance_codex_security_logs}
  */
  readonly openaiComplianceCodexSecurityLogs?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs;
  /**
  * User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_conversation_messages IntegrationOpenaiComplianceAccount#openai_compliance_conversation_messages}
  */
  readonly openaiComplianceConversationMessages?: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages;
}

export function integrationOpenaiComplianceAccountDataflowsToTerraform(struct?: IntegrationOpenaiComplianceAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    openai_compliance_agent_console: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct!.openaiComplianceAgentConsole),
    openai_compliance_app_auth_logs: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct!.openaiComplianceAppAuthLogs),
    openai_compliance_app_logs: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct!.openaiComplianceAppLogs),
    openai_compliance_audit_logs: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct!.openaiComplianceAuditLogs),
    openai_compliance_auth_logs: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct!.openaiComplianceAuthLogs),
    openai_compliance_codex_logs: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct!.openaiComplianceCodexLogs),
    openai_compliance_codex_security_logs: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct!.openaiComplianceCodexSecurityLogs),
    openai_compliance_conversation_messages: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToTerraform(struct!.openaiComplianceConversationMessages),
  }
}


export function integrationOpenaiComplianceAccountDataflowsToHclTerraform(struct?: IntegrationOpenaiComplianceAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    openai_compliance_agent_console: {
      value: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct!.openaiComplianceAgentConsole),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs",
    },
    openai_compliance_app_auth_logs: {
      value: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct!.openaiComplianceAppAuthLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs",
    },
    openai_compliance_app_logs: {
      value: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct!.openaiComplianceAppLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs",
    },
    openai_compliance_audit_logs: {
      value: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct!.openaiComplianceAuditLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs",
    },
    openai_compliance_auth_logs: {
      value: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct!.openaiComplianceAuthLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs",
    },
    openai_compliance_codex_logs: {
      value: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct!.openaiComplianceCodexLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs",
    },
    openai_compliance_codex_security_logs: {
      value: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct!.openaiComplianceCodexSecurityLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs",
    },
    openai_compliance_conversation_messages: {
      value: integrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsToHclTerraform(struct!.openaiComplianceConversationMessages),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationOpenaiComplianceAccountDataflowsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiComplianceAccountDataflows | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._openaiComplianceAgentConsole?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceAgentConsole = this._openaiComplianceAgentConsole?.internalValue;
    }
    if (this._openaiComplianceAppAuthLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceAppAuthLogs = this._openaiComplianceAppAuthLogs?.internalValue;
    }
    if (this._openaiComplianceAppLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceAppLogs = this._openaiComplianceAppLogs?.internalValue;
    }
    if (this._openaiComplianceAuditLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceAuditLogs = this._openaiComplianceAuditLogs?.internalValue;
    }
    if (this._openaiComplianceAuthLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceAuthLogs = this._openaiComplianceAuthLogs?.internalValue;
    }
    if (this._openaiComplianceCodexLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceCodexLogs = this._openaiComplianceCodexLogs?.internalValue;
    }
    if (this._openaiComplianceCodexSecurityLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceCodexSecurityLogs = this._openaiComplianceCodexSecurityLogs?.internalValue;
    }
    if (this._openaiComplianceConversationMessages?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceConversationMessages = this._openaiComplianceConversationMessages?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiComplianceAccountDataflows | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._openaiComplianceAgentConsole.internalValue = undefined;
      this._openaiComplianceAppAuthLogs.internalValue = undefined;
      this._openaiComplianceAppLogs.internalValue = undefined;
      this._openaiComplianceAuditLogs.internalValue = undefined;
      this._openaiComplianceAuthLogs.internalValue = undefined;
      this._openaiComplianceCodexLogs.internalValue = undefined;
      this._openaiComplianceCodexSecurityLogs.internalValue = undefined;
      this._openaiComplianceConversationMessages.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._openaiComplianceAgentConsole.internalValue = value.openaiComplianceAgentConsole;
      this._openaiComplianceAppAuthLogs.internalValue = value.openaiComplianceAppAuthLogs;
      this._openaiComplianceAppLogs.internalValue = value.openaiComplianceAppLogs;
      this._openaiComplianceAuditLogs.internalValue = value.openaiComplianceAuditLogs;
      this._openaiComplianceAuthLogs.internalValue = value.openaiComplianceAuthLogs;
      this._openaiComplianceCodexLogs.internalValue = value.openaiComplianceCodexLogs;
      this._openaiComplianceCodexSecurityLogs.internalValue = value.openaiComplianceCodexSecurityLogs;
      this._openaiComplianceConversationMessages.internalValue = value.openaiComplianceConversationMessages;
    }
  }

  // openai_compliance_agent_console - computed: true, optional: true, required: false
  private _openaiComplianceAgentConsole = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(this, "openai_compliance_agent_console");
  public get openaiComplianceAgentConsole() {
    return this._openaiComplianceAgentConsole;
  }
  public putOpenaiComplianceAgentConsole(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole) {
    this._openaiComplianceAgentConsole.internalValue = value;
  }
  public resetOpenaiComplianceAgentConsole() {
    this._openaiComplianceAgentConsole.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceAgentConsoleInput(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole | cdktn.IResolvable | undefined {
    return this._openaiComplianceAgentConsole.internalValue;
  }

  // openai_compliance_app_auth_logs - computed: true, optional: true, required: false
  private _openaiComplianceAppAuthLogs = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(this, "openai_compliance_app_auth_logs");
  public get openaiComplianceAppAuthLogs() {
    return this._openaiComplianceAppAuthLogs;
  }
  public putOpenaiComplianceAppAuthLogs(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs) {
    this._openaiComplianceAppAuthLogs.internalValue = value;
  }
  public resetOpenaiComplianceAppAuthLogs() {
    this._openaiComplianceAppAuthLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceAppAuthLogsInput(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs | cdktn.IResolvable | undefined {
    return this._openaiComplianceAppAuthLogs.internalValue;
  }

  // openai_compliance_app_logs - computed: true, optional: true, required: false
  private _openaiComplianceAppLogs = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(this, "openai_compliance_app_logs");
  public get openaiComplianceAppLogs() {
    return this._openaiComplianceAppLogs;
  }
  public putOpenaiComplianceAppLogs(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs) {
    this._openaiComplianceAppLogs.internalValue = value;
  }
  public resetOpenaiComplianceAppLogs() {
    this._openaiComplianceAppLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceAppLogsInput() {
    return this._openaiComplianceAppLogs.internalValue;
  }

  // openai_compliance_audit_logs - computed: true, optional: true, required: false
  private _openaiComplianceAuditLogs = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(this, "openai_compliance_audit_logs");
  public get openaiComplianceAuditLogs() {
    return this._openaiComplianceAuditLogs;
  }
  public putOpenaiComplianceAuditLogs(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs) {
    this._openaiComplianceAuditLogs.internalValue = value;
  }
  public resetOpenaiComplianceAuditLogs() {
    this._openaiComplianceAuditLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceAuditLogsInput(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs | cdktn.IResolvable | undefined {
    return this._openaiComplianceAuditLogs.internalValue;
  }

  // openai_compliance_auth_logs - computed: true, optional: true, required: false
  private _openaiComplianceAuthLogs = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(this, "openai_compliance_auth_logs");
  public get openaiComplianceAuthLogs() {
    return this._openaiComplianceAuthLogs;
  }
  public putOpenaiComplianceAuthLogs(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs) {
    this._openaiComplianceAuthLogs.internalValue = value;
  }
  public resetOpenaiComplianceAuthLogs() {
    this._openaiComplianceAuthLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceAuthLogsInput(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs | cdktn.IResolvable | undefined {
    return this._openaiComplianceAuthLogs.internalValue;
  }

  // openai_compliance_codex_logs - computed: true, optional: true, required: false
  private _openaiComplianceCodexLogs = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(this, "openai_compliance_codex_logs");
  public get openaiComplianceCodexLogs() {
    return this._openaiComplianceCodexLogs;
  }
  public putOpenaiComplianceCodexLogs(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs) {
    this._openaiComplianceCodexLogs.internalValue = value;
  }
  public resetOpenaiComplianceCodexLogs() {
    this._openaiComplianceCodexLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceCodexLogsInput(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs | cdktn.IResolvable | undefined {
    return this._openaiComplianceCodexLogs.internalValue;
  }

  // openai_compliance_codex_security_logs - computed: true, optional: true, required: false
  private _openaiComplianceCodexSecurityLogs = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(this, "openai_compliance_codex_security_logs");
  public get openaiComplianceCodexSecurityLogs() {
    return this._openaiComplianceCodexSecurityLogs;
  }
  public putOpenaiComplianceCodexSecurityLogs(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs) {
    this._openaiComplianceCodexSecurityLogs.internalValue = value;
  }
  public resetOpenaiComplianceCodexSecurityLogs() {
    this._openaiComplianceCodexSecurityLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceCodexSecurityLogsInput(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs | cdktn.IResolvable | undefined {
    return this._openaiComplianceCodexSecurityLogs.internalValue;
  }

  // openai_compliance_conversation_messages - computed: true, optional: true, required: false
  private _openaiComplianceConversationMessages = new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(this, "openai_compliance_conversation_messages");
  public get openaiComplianceConversationMessages() {
    return this._openaiComplianceConversationMessages;
  }
  public putOpenaiComplianceConversationMessages(value: IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages) {
    this._openaiComplianceConversationMessages.internalValue = value;
  }
  public resetOpenaiComplianceConversationMessages() {
    this._openaiComplianceConversationMessages.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceConversationMessagesInput(): IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages | cdktn.IResolvable | undefined {
    return this._openaiComplianceConversationMessages.internalValue;
  }
}
export interface IntegrationOpenaiComplianceAccountSettings {
  /**
  * ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings. Use the workspace ID, not the organization ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_workspace_id IntegrationOpenaiComplianceAccount#openai_compliance_workspace_id}
  */
  readonly openaiComplianceWorkspaceId: string;
}

export function integrationOpenaiComplianceAccountSettingsToTerraform(struct?: IntegrationOpenaiComplianceAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    openai_compliance_workspace_id: cdktn.stringToTerraform(struct!.openaiComplianceWorkspaceId),
  }
}


export function integrationOpenaiComplianceAccountSettingsToHclTerraform(struct?: IntegrationOpenaiComplianceAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    openai_compliance_workspace_id: {
      value: cdktn.stringToHclTerraform(struct!.openaiComplianceWorkspaceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationOpenaiComplianceAccountSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationOpenaiComplianceAccountSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._openaiComplianceWorkspaceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.openaiComplianceWorkspaceId = this._openaiComplianceWorkspaceId;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationOpenaiComplianceAccountSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._openaiComplianceWorkspaceId = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._openaiComplianceWorkspaceId = value.openaiComplianceWorkspaceId;
    }
  }

  // openai_compliance_workspace_id - computed: false, optional: false, required: true
  private _openaiComplianceWorkspaceId?: string; 
  public get openaiComplianceWorkspaceId() {
    return this.getStringAttribute('openai_compliance_workspace_id');
  }
  public set openaiComplianceWorkspaceId(value: string) {
    this._openaiComplianceWorkspaceId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get openaiComplianceWorkspaceIdInput() {
    return this._openaiComplianceWorkspaceId;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account datadog_integration_openai_compliance_account}
*/
export class IntegrationOpenaiComplianceAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_openai_compliance_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationOpenaiComplianceAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationOpenaiComplianceAccount to import
  * @param importFromId The id of the existing IntegrationOpenaiComplianceAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationOpenaiComplianceAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_openai_compliance_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account datadog_integration_openai_compliance_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationOpenaiComplianceAccountConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationOpenaiComplianceAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_openai_compliance_account',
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
    this._dataflows.internalValue = config.dataflows;
    this._name = config.name;
    this._settings.internalValue = config.settings;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // authentication - computed: false, optional: false, required: true
  private _authentication = new IntegrationOpenaiComplianceAccountAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: IntegrationOpenaiComplianceAccountAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }

  // dataflows - computed: true, optional: true, required: false
  private _dataflows = new IntegrationOpenaiComplianceAccountDataflowsOutputReference(this, "dataflows");
  public get dataflows() {
    return this._dataflows;
  }
  public putDataflows(value: IntegrationOpenaiComplianceAccountDataflows) {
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
  private _settings = new IntegrationOpenaiComplianceAccountSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationOpenaiComplianceAccountSettings) {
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
      authentication: integrationOpenaiComplianceAccountAuthenticationToTerraform(this._authentication.internalValue),
      dataflows: integrationOpenaiComplianceAccountDataflowsToTerraform(this._dataflows.internalValue),
      name: cdktn.stringToTerraform(this._name),
      settings: integrationOpenaiComplianceAccountSettingsToTerraform(this._settings.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      authentication: {
        value: integrationOpenaiComplianceAccountAuthenticationToHclTerraform(this._authentication.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiComplianceAccountAuthentication",
      },
      dataflows: {
        value: integrationOpenaiComplianceAccountDataflowsToHclTerraform(this._dataflows.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiComplianceAccountDataflows",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      settings: {
        value: integrationOpenaiComplianceAccountSettingsToHclTerraform(this._settings.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationOpenaiComplianceAccountSettings",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
