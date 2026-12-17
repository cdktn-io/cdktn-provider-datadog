/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface IntegrationCoreweaveCloudAccountConfig extends cdktn.TerraformMetaArguments {
  /**
  * Authentication configured on the CoreWeave integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#authentication IntegrationCoreweaveCloudAccount#authentication}
  */
  readonly authentication: IntegrationCoreweaveCloudAccountAuthentication;
  /**
  * Data Datadog collects from CoreWeave, keyed by dataflow id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#dataflows IntegrationCoreweaveCloudAccount#dataflows}
  */
  readonly dataflows?: IntegrationCoreweaveCloudAccountDataflows;
  /**
  * Human-readable name of the CoreWeave integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#name IntegrationCoreweaveCloudAccount#name}
  */
  readonly name: string;
  /**
  * Settings configured on the CoreWeave integration account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#settings IntegrationCoreweaveCloudAccount#settings}
  */
  readonly settings: IntegrationCoreweaveCloudAccountSettings;
}
export interface IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth {
  /**
  * Secret CoreWeave API access token used to authenticate with CoreWeave. Values that do not start with `CW-SECRET-` are rejected with a `422` response. Exactly one of `api_token` or `api_token_wo` must be set. Prefer `api_token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token IntegrationCoreweaveCloudAccount#api_token}
  */
  readonly apiToken?: string;
  /**
  * Secret CoreWeave API access token used to authenticate with CoreWeave. Values that do not start with `CW-SECRET-` are rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo IntegrationCoreweaveCloudAccount#api_token_wo}
  */
  readonly apiTokenWo?: string;
  /**
  * Version trigger for api_token_wo rotation. String length must be at least 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo_version IntegrationCoreweaveCloudAccount#api_token_wo_version}
  */
  readonly apiTokenWoVersion?: string;
  /**
  * The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#auth_type IntegrationCoreweaveCloudAccount#auth_type}
  */
  readonly authType?: string;
}

export function integrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthToTerraform(struct?: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    api_token: cdktn.stringToTerraform(struct!.apiToken),
    api_token_wo: cdktn.stringToTerraform(struct!.apiTokenWo),
    api_token_wo_version: cdktn.stringToTerraform(struct!.apiTokenWoVersion),
    auth_type: cdktn.stringToTerraform(struct!.authType),
  }
}


export function integrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthToHclTerraform(struct?: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    api_token: {
      value: cdktn.stringToHclTerraform(struct!.apiToken),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    api_token_wo: {
      value: cdktn.stringToHclTerraform(struct!.apiTokenWo),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    api_token_wo_version: {
      value: cdktn.stringToHclTerraform(struct!.apiTokenWoVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    auth_type: {
      value: cdktn.stringToHclTerraform(struct!.authType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._apiToken !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiToken = this._apiToken;
    }
    if (this._apiTokenWo !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiTokenWo = this._apiTokenWo;
    }
    if (this._apiTokenWoVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.apiTokenWoVersion = this._apiTokenWoVersion;
    }
    if (this._authType !== undefined) {
      hasAnyValues = true;
      internalValueResult.authType = this._authType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._apiToken = undefined;
      this._apiTokenWo = undefined;
      this._apiTokenWoVersion = undefined;
      this._authType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._apiToken = value.apiToken;
      this._apiTokenWo = value.apiTokenWo;
      this._apiTokenWoVersion = value.apiTokenWoVersion;
      this._authType = value.authType;
    }
  }

  // api_token - computed: false, optional: true, required: false
  private _apiToken?: string; 
  public get apiToken() {
    return this.getStringAttribute('api_token');
  }
  public set apiToken(value: string) {
    this._apiToken = value;
  }
  public resetApiToken() {
    this._apiToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiTokenInput() {
    return this._apiToken;
  }

  // api_token_wo - computed: false, optional: true, required: false
  private _apiTokenWo?: string; 
  /**
  * @deprecated Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.
  */
  public get apiTokenWo() {
    return this.getStringAttribute('api_token_wo');
  }
  public set apiTokenWo(value: string) {
    this._apiTokenWo = value;
  }
  public resetApiTokenWo() {
    this._apiTokenWo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiTokenWoInput() {
    return this._apiTokenWo;
  }

  // api_token_wo_version - computed: false, optional: true, required: false
  private _apiTokenWoVersion?: string; 
  public get apiTokenWoVersion() {
    return this.getStringAttribute('api_token_wo_version');
  }
  public set apiTokenWoVersion(value: string) {
    this._apiTokenWoVersion = value;
  }
  public resetApiTokenWoVersion() {
    this._apiTokenWoVersion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiTokenWoVersionInput() {
    return this._apiTokenWoVersion;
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
}
export interface IntegrationCoreweaveCloudAccountAuthentication {
  /**
  * The API token authentication method configured on the account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#core_weave_cloud_integration_account_api_token_auth IntegrationCoreweaveCloudAccount#core_weave_cloud_integration_account_api_token_auth}
  */
  readonly coreWeaveCloudIntegrationAccountApiTokenAuth?: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth;
}

export function integrationCoreweaveCloudAccountAuthenticationToTerraform(struct?: IntegrationCoreweaveCloudAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    core_weave_cloud_integration_account_api_token_auth: integrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthToTerraform(struct!.coreWeaveCloudIntegrationAccountApiTokenAuth),
  }
}


export function integrationCoreweaveCloudAccountAuthenticationToHclTerraform(struct?: IntegrationCoreweaveCloudAccountAuthentication | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    core_weave_cloud_integration_account_api_token_auth: {
      value: integrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthToHclTerraform(struct!.coreWeaveCloudIntegrationAccountApiTokenAuth),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationCoreweaveCloudAccountAuthenticationOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationCoreweaveCloudAccountAuthentication | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._coreWeaveCloudIntegrationAccountApiTokenAuth?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.coreWeaveCloudIntegrationAccountApiTokenAuth = this._coreWeaveCloudIntegrationAccountApiTokenAuth?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationCoreweaveCloudAccountAuthentication | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._coreWeaveCloudIntegrationAccountApiTokenAuth.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._coreWeaveCloudIntegrationAccountApiTokenAuth.internalValue = value.coreWeaveCloudIntegrationAccountApiTokenAuth;
    }
  }

  // core_weave_cloud_integration_account_api_token_auth - computed: false, optional: true, required: false
  private _coreWeaveCloudIntegrationAccountApiTokenAuth = new IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference(this, "core_weave_cloud_integration_account_api_token_auth");
  public get coreWeaveCloudIntegrationAccountApiTokenAuth() {
    return this._coreWeaveCloudIntegrationAccountApiTokenAuth;
  }
  public putCoreWeaveCloudIntegrationAccountApiTokenAuth(value: IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth) {
    this._coreWeaveCloudIntegrationAccountApiTokenAuth.internalValue = value;
  }
  public resetCoreWeaveCloudIntegrationAccountApiTokenAuth() {
    this._coreWeaveCloudIntegrationAccountApiTokenAuth.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get coreWeaveCloudIntegrationAccountApiTokenAuthInput() {
    return this._coreWeaveCloudIntegrationAccountApiTokenAuth.internalValue;
  }
}
export interface IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs {
  /**
  * Whether Datadog collects this data. Absent when the dataflow has never been configured, in which case the documented default applies.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsToTerraform(struct?: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsToHclTerraform(struct?: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs | cdktn.IResolvable): any {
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

export class IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs | cdktn.IResolvable | undefined) {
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
export interface IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics {
  /**
  * Whether Datadog collects this data. Absent when the dataflow has never been configured, in which case the documented default applies.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function integrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsToTerraform(struct?: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function integrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsToHclTerraform(struct?: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics | cdktn.IResolvable): any {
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

export class IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics | cdktn.IResolvable | undefined {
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

  public set internalValue(value: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics | cdktn.IResolvable | undefined) {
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
export interface IntegrationCoreweaveCloudAccountDataflows {
  /**
  * Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`. Logs from your own workloads and Kubernetes audit logs are not collected. Logs are sent with `source:coreweave`, with CoreWeave log labels such as `namespace`, `app`, and `systemd_unit` added as tags.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_logs IntegrationCoreweaveCloudAccount#coreweave_cloud_logs}
  */
  readonly coreweaveCloudLogs?: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs;
  /**
  * Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_metrics IntegrationCoreweaveCloudAccount#coreweave_cloud_metrics}
  */
  readonly coreweaveCloudMetrics?: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics;
}

export function integrationCoreweaveCloudAccountDataflowsToTerraform(struct?: IntegrationCoreweaveCloudAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    coreweave_cloud_logs: integrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsToTerraform(struct!.coreweaveCloudLogs),
    coreweave_cloud_metrics: integrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsToTerraform(struct!.coreweaveCloudMetrics),
  }
}


export function integrationCoreweaveCloudAccountDataflowsToHclTerraform(struct?: IntegrationCoreweaveCloudAccountDataflows | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    coreweave_cloud_logs: {
      value: integrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsToHclTerraform(struct!.coreweaveCloudLogs),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs",
    },
    coreweave_cloud_metrics: {
      value: integrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsToHclTerraform(struct!.coreweaveCloudMetrics),
      isBlock: true,
      type: "struct",
      storageClassType: "IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class IntegrationCoreweaveCloudAccountDataflowsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationCoreweaveCloudAccountDataflows | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._coreweaveCloudLogs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.coreweaveCloudLogs = this._coreweaveCloudLogs?.internalValue;
    }
    if (this._coreweaveCloudMetrics?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.coreweaveCloudMetrics = this._coreweaveCloudMetrics?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationCoreweaveCloudAccountDataflows | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._coreweaveCloudLogs.internalValue = undefined;
      this._coreweaveCloudMetrics.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._coreweaveCloudLogs.internalValue = value.coreweaveCloudLogs;
      this._coreweaveCloudMetrics.internalValue = value.coreweaveCloudMetrics;
    }
  }

  // coreweave_cloud_logs - computed: true, optional: true, required: false
  private _coreweaveCloudLogs = new IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference(this, "coreweave_cloud_logs");
  public get coreweaveCloudLogs() {
    return this._coreweaveCloudLogs;
  }
  public putCoreweaveCloudLogs(value: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs) {
    this._coreweaveCloudLogs.internalValue = value;
  }
  public resetCoreweaveCloudLogs() {
    this._coreweaveCloudLogs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get coreweaveCloudLogsInput() {
    return this._coreweaveCloudLogs.internalValue;
  }

  // coreweave_cloud_metrics - computed: true, optional: true, required: false
  private _coreweaveCloudMetrics = new IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference(this, "coreweave_cloud_metrics");
  public get coreweaveCloudMetrics() {
    return this._coreweaveCloudMetrics;
  }
  public putCoreweaveCloudMetrics(value: IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics) {
    this._coreweaveCloudMetrics.internalValue = value;
  }
  public resetCoreweaveCloudMetrics() {
    this._coreweaveCloudMetrics.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get coreweaveCloudMetricsInput() {
    return this._coreweaveCloudMetrics.internalValue;
  }
}
export interface IntegrationCoreweaveCloudAccountSettings {
  /**
  * Tags added to all data collected from this CoreWeave account.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#account_tags IntegrationCoreweaveCloudAccount#account_tags}
  */
  readonly accountTags?: string[];
  /**
  * Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#cluster_filters IntegrationCoreweaveCloudAccount#cluster_filters}
  */
  readonly clusterFilters?: string[];
}

export function integrationCoreweaveCloudAccountSettingsToTerraform(struct?: IntegrationCoreweaveCloudAccountSettings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    account_tags: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.accountTags),
    cluster_filters: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.clusterFilters),
  }
}


export function integrationCoreweaveCloudAccountSettingsToHclTerraform(struct?: IntegrationCoreweaveCloudAccountSettings | cdktn.IResolvable): any {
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

export class IntegrationCoreweaveCloudAccountSettingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): IntegrationCoreweaveCloudAccountSettings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._accountTags !== undefined) {
      hasAnyValues = true;
      internalValueResult.accountTags = this._accountTags;
    }
    if (this._clusterFilters !== undefined) {
      hasAnyValues = true;
      internalValueResult.clusterFilters = this._clusterFilters;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: IntegrationCoreweaveCloudAccountSettings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._accountTags = undefined;
      this._clusterFilters = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._accountTags = value.accountTags;
      this._clusterFilters = value.clusterFilters;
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

/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account datadog_integration_coreweave_cloud_account}
*/
export class IntegrationCoreweaveCloudAccount extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog_integration_coreweave_cloud_account";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the IntegrationCoreweaveCloudAccount to import
  * @param importFromId The id of the existing IntegrationCoreweaveCloudAccount that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the IntegrationCoreweaveCloudAccount to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog_integration_coreweave_cloud_account", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account datadog_integration_coreweave_cloud_account} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options IntegrationCoreweaveCloudAccountConfig
  */
  public constructor(scope: Construct, id: string, config: IntegrationCoreweaveCloudAccountConfig) {
    super(scope, id, {
      terraformResourceType: 'datadog_integration_coreweave_cloud_account',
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
  private _authentication = new IntegrationCoreweaveCloudAccountAuthenticationOutputReference(this, "authentication");
  public get authentication() {
    return this._authentication;
  }
  public putAuthentication(value: IntegrationCoreweaveCloudAccountAuthentication) {
    this._authentication.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get authenticationInput() {
    return this._authentication.internalValue;
  }

  // dataflows - computed: true, optional: true, required: false
  private _dataflows = new IntegrationCoreweaveCloudAccountDataflowsOutputReference(this, "dataflows");
  public get dataflows() {
    return this._dataflows;
  }
  public putDataflows(value: IntegrationCoreweaveCloudAccountDataflows) {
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
  private _settings = new IntegrationCoreweaveCloudAccountSettingsOutputReference(this, "settings");
  public get settings() {
    return this._settings;
  }
  public putSettings(value: IntegrationCoreweaveCloudAccountSettings) {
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
      authentication: integrationCoreweaveCloudAccountAuthenticationToTerraform(this._authentication.internalValue),
      dataflows: integrationCoreweaveCloudAccountDataflowsToTerraform(this._dataflows.internalValue),
      name: cdktn.stringToTerraform(this._name),
      settings: integrationCoreweaveCloudAccountSettingsToTerraform(this._settings.internalValue),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      authentication: {
        value: integrationCoreweaveCloudAccountAuthenticationToHclTerraform(this._authentication.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationCoreweaveCloudAccountAuthentication",
      },
      dataflows: {
        value: integrationCoreweaveCloudAccountDataflowsToHclTerraform(this._dataflows.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationCoreweaveCloudAccountDataflows",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      settings: {
        value: integrationCoreweaveCloudAccountSettingsToHclTerraform(this._settings.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "IntegrationCoreweaveCloudAccountSettings",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
