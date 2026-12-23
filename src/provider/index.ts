/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DatadogProviderConfig {
  /**
  * Datadog API key. Required when `validate` is true unless authentication uses AWS WIF, a bearer token, or Terraform Dynamic Provider Credentials. This can also be set via the `DD_API_KEY` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#api_key DatadogProvider#api_key}
  */
  readonly apiKey?: string;
  /**
  * The API URL. This can also be set via the DD_HOST environment variable, and defaults to `https://api.datadoghq.com`. Note that this URL must not end with the `/api/` path. For example, `https://api.datadoghq.com/` is a correct value, while `https://api.datadoghq.com/api/` is not. And if you're working with "EU" version of Datadog, use `https://api.datadoghq.eu/`. Other Datadog region examples: `https://api.us5.datadoghq.com/`, `https://api.us3.datadoghq.com/` and `https://api.ddog-gov.com/`. See https://docs.datadoghq.com/getting_started/site/ for all available regions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#api_url DatadogProvider#api_url}
  */
  readonly apiUrl?: string;
  /**
  * Datadog application key. Required when `validate` is true unless authentication uses AWS WIF, a bearer token, or Terraform Dynamic Provider Credentials. This can also be set via the `DD_APP_KEY` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#app_key DatadogProvider#app_key}
  */
  readonly appKey?: string;
  /**
  * An optional explicit AWS access key ID used for cloud-provider-based authentication. This can also be set using the `AWS_ACCESS_KEY_ID` environment variable. When explicit credentials are omitted, the AWS SDK default credential chain is used.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_access_key_id DatadogProvider#aws_access_key_id}
  */
  readonly awsAccessKeyId?: string;
  /**
  * An optional explicit AWS secret access key used for cloud-provider-based authentication. This can also be set using the `AWS_SECRET_ACCESS_KEY` environment variable. It must be provided together with `aws_access_key_id`. Omit both fields to use the AWS SDK default credential chain.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_secret_access_key DatadogProvider#aws_secret_access_key}
  */
  readonly awsSecretAccessKey?: string;
  /**
  * An optional AWS session token used with explicit temporary credentials for cloud-provider-based authentication. This can also be set using the `AWS_SESSION_TOKEN` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_session_token DatadogProvider#aws_session_token}
  */
  readonly awsSessionToken?: string;
  /**
  * Datadog credential sent in the `Authorization: Bearer <token>` header. Accepts personal access tokens (`ddpat_*`) and service-account access tokens (`ddsat_*`). When set, the provider authenticates with `Authorization: Bearer <token>` instead of the `DD-API-KEY` / `DD-APPLICATION-KEY` headers. This can also be set via the `DD_BEARER_TOKEN` or `DATADOG_BEARER_TOKEN` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#bearer_token DatadogProvider#bearer_token}
  */
  readonly bearerToken?: string;
  /**
  * The cloud provider region specifier; used for cloud-provider-based authentication. For example, `us-east-1` for AWS. When omitted for AWS, the region is loaded from the AWS SDK default configuration chain.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#cloud_provider_region DatadogProvider#cloud_provider_region}
  */
  readonly cloudProviderRegion?: string;
  /**
  * Specifies the cloud provider used for cloud-provider-based authentication, enabling keyless access without API or app keys. Valid values are [`aws`, `github`]; `github` authenticates from a GitHub Actions job. This can also be set using the `DD_CLOUD_PROVIDER_TYPE` environment variable. This feature is in Preview. If you'd like to enable it for your organization, contact [support](https://docs.datadoghq.com/help/).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#cloud_provider_type DatadogProvider#cloud_provider_type}
  */
  readonly cloudProviderType?: string;
  /**
  * The HTTP request retry back off base. Defaults to 2.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_backoff_base DatadogProvider#http_client_retry_backoff_base}
  */
  readonly httpClientRetryBackoffBase?: number;
  /**
  * The HTTP request retry back off multiplier. Defaults to 2.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_backoff_multiplier DatadogProvider#http_client_retry_backoff_multiplier}
  */
  readonly httpClientRetryBackoffMultiplier?: number;
  /**
  * Enables request retries on HTTP status codes 429 and 5xx. Valid values are [`true`, `false`]. Defaults to `true`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_enabled DatadogProvider#http_client_retry_enabled}
  */
  readonly httpClientRetryEnabled?: string;
  /**
  * The maximum random delay added to each HTTP request retry. Defaults to 0 seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_jitter DatadogProvider#http_client_retry_jitter}
  */
  readonly httpClientRetryJitter?: number;
  /**
  * The HTTP request maximum retry number. Defaults to 3.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_max_retries DatadogProvider#http_client_retry_max_retries}
  */
  readonly httpClientRetryMaxRetries?: number;
  /**
  * The HTTP request retry timeout period. Defaults to 60 seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_timeout DatadogProvider#http_client_retry_timeout}
  */
  readonly httpClientRetryTimeout?: number;
  /**
  * [Experimental - Monitors and Service Level Objectives only] Tag keys whose drift Terraform should ignore across all resources that support `ignore_tag_keys`. A resource's own `ignore_tag_keys` is merged with this list for that resource. Any `:value` suffix is ignored.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#ignore_tag_keys DatadogProvider#ignore_tag_keys}
  */
  readonly ignoreTagKeys?: string[];
  /**
  * The organization UUID; required for AWS WIF, GitHub Actions WIF, and `use_pup`. Optional for Terraform Dynamic Provider Credentials, but when configured it must match the organization UUID in the token audience. This can also be set using the `DD_ORG_UUID` environment variable. See the [Datadog API documentation](https://docs.datadoghq.com/api/v1/organizations/) for more information.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#org_uuid DatadogProvider#org_uuid}
  */
  readonly orgUuid?: string;
  /**
  * Get a bearer token from the pup CLI (pup auth token) after you run pup auth login, so you don't need to store an API key, application key, or access token. Used only when api_key, app_key, bearer_token, cloud provider authentication, and HCP Terraform dynamic provider credentials are all absent. The provider requests a new token when the current one expires, and fails if pup is then logged in as a different user. Requires org_uuid, and every token must belong to that organization. You can also set this with the `DD_USE_PUP` environment variable.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#use_pup DatadogProvider#use_pup}
  */
  readonly usePup?: boolean | cdktn.IResolvable;
  /**
  * Enables credential validation during provider initialization. Valid values are [`true`, `false`]. Default is true. When false, initial credential validation is skipped.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#validate DatadogProvider#validate}
  */
  readonly validate?: string;
  /**
  * Selects the HCP Terraform workload identity token tag for this provider configuration, for example DATADOG_ORG_A selects TFC_WORKLOAD_IDENTITY_TOKEN_DATADOG_ORG_A. When set, that token must be present and have a valid Datadog audience; no other token or environment authentication is used as fallback. Explicit API/application keys, bearer_token, or cloud_provider_type take precedence. When unset or empty, automatically tries the DATADOG tag and then the untagged token. Tags may contain only letters, numbers, and underscores; TYPE is reserved.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#workload_identity_token_tag DatadogProvider#workload_identity_token_tag}
  */
  readonly workloadIdentityTokenTag?: string;
  /**
  * Alias name
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#alias DatadogProvider#alias}
  */
  readonly alias?: string;
  /**
  * default_tags block
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#default_tags DatadogProvider#default_tags}
  */
  readonly defaultTags?: DatadogProviderDefaultTags;
}
export interface DatadogProviderDefaultTags {
  /**
  * [Experimental - Action Connections, Logs Indexes, Logs Pipelines, Monitors, Security Monitoring Rules, and Service Level Objectives only] Resource tags to be applied by default across all resources.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#tags DatadogProvider#tags}
  */
  readonly tags?: { [key: string]: string };
}

export function datadogProviderDefaultTagsToTerraform(struct?: DatadogProviderDefaultTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    tags: cdktn.hashMapper(cdktn.stringToTerraform)(struct!.tags),
  }
}


export function datadogProviderDefaultTagsToHclTerraform(struct?: DatadogProviderDefaultTags): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    tags: {
      value: cdktn.hashMapperHcl(cdktn.stringToHclTerraform)(struct!.tags),
      isBlock: false,
      type: "map",
      storageClassType: "stringMap",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}


/**
* Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs datadog}
*/
export class DatadogProvider extends cdktn.TerraformProvider {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "datadog";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DatadogProvider resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DatadogProvider to import
  * @param importFromId The id of the existing DatadogProvider that should be imported. Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DatadogProvider to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "datadog", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs datadog} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DatadogProviderConfig = {}
  */
  public constructor(scope: Construct, id: string, config: DatadogProviderConfig = {}) {
    super(scope, id, {
      terraformResourceType: 'datadog',
      terraformGeneratorMetadata: {
        providerName: 'datadog',
        providerVersion: '4.35.0',
        providerVersionConstraint: '~> 4.0'
      },
      terraformProviderSource: 'DataDog/datadog'
    });
    this._apiKey = config.apiKey;
    this._apiUrl = config.apiUrl;
    this._appKey = config.appKey;
    this._awsAccessKeyId = config.awsAccessKeyId;
    this._awsSecretAccessKey = config.awsSecretAccessKey;
    this._awsSessionToken = config.awsSessionToken;
    this._bearerToken = config.bearerToken;
    this._cloudProviderRegion = config.cloudProviderRegion;
    this._cloudProviderType = config.cloudProviderType;
    this._httpClientRetryBackoffBase = config.httpClientRetryBackoffBase;
    this._httpClientRetryBackoffMultiplier = config.httpClientRetryBackoffMultiplier;
    this._httpClientRetryEnabled = config.httpClientRetryEnabled;
    this._httpClientRetryJitter = config.httpClientRetryJitter;
    this._httpClientRetryMaxRetries = config.httpClientRetryMaxRetries;
    this._httpClientRetryTimeout = config.httpClientRetryTimeout;
    this._ignoreTagKeys = config.ignoreTagKeys;
    this._orgUuid = config.orgUuid;
    this._usePup = config.usePup;
    this._validate = config.validate;
    this._workloadIdentityTokenTag = config.workloadIdentityTokenTag;
    this._alias = config.alias;
    this._defaultTags = config.defaultTags;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // api_key - computed: false, optional: true, required: false
  private _apiKey?: string; 
  public get apiKey() {
    return this._apiKey;
  }
  public set apiKey(value: string | undefined) {
    this._apiKey = value;
  }
  public resetApiKey() {
    this._apiKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiKeyInput() {
    return this._apiKey;
  }

  // api_url - computed: false, optional: true, required: false
  private _apiUrl?: string; 
  public get apiUrl() {
    return this._apiUrl;
  }
  public set apiUrl(value: string | undefined) {
    this._apiUrl = value;
  }
  public resetApiUrl() {
    this._apiUrl = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get apiUrlInput() {
    return this._apiUrl;
  }

  // app_key - computed: false, optional: true, required: false
  private _appKey?: string; 
  public get appKey() {
    return this._appKey;
  }
  public set appKey(value: string | undefined) {
    this._appKey = value;
  }
  public resetAppKey() {
    this._appKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get appKeyInput() {
    return this._appKey;
  }

  // aws_access_key_id - computed: false, optional: true, required: false
  private _awsAccessKeyId?: string; 
  public get awsAccessKeyId() {
    return this._awsAccessKeyId;
  }
  public set awsAccessKeyId(value: string | undefined) {
    this._awsAccessKeyId = value;
  }
  public resetAwsAccessKeyId() {
    this._awsAccessKeyId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsAccessKeyIdInput() {
    return this._awsAccessKeyId;
  }

  // aws_secret_access_key - computed: false, optional: true, required: false
  private _awsSecretAccessKey?: string; 
  public get awsSecretAccessKey() {
    return this._awsSecretAccessKey;
  }
  public set awsSecretAccessKey(value: string | undefined) {
    this._awsSecretAccessKey = value;
  }
  public resetAwsSecretAccessKey() {
    this._awsSecretAccessKey = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsSecretAccessKeyInput() {
    return this._awsSecretAccessKey;
  }

  // aws_session_token - computed: false, optional: true, required: false
  private _awsSessionToken?: string; 
  public get awsSessionToken() {
    return this._awsSessionToken;
  }
  public set awsSessionToken(value: string | undefined) {
    this._awsSessionToken = value;
  }
  public resetAwsSessionToken() {
    this._awsSessionToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get awsSessionTokenInput() {
    return this._awsSessionToken;
  }

  // bearer_token - computed: false, optional: true, required: false
  private _bearerToken?: string; 
  public get bearerToken() {
    return this._bearerToken;
  }
  public set bearerToken(value: string | undefined) {
    this._bearerToken = value;
  }
  public resetBearerToken() {
    this._bearerToken = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bearerTokenInput() {
    return this._bearerToken;
  }

  // cloud_provider_region - computed: false, optional: true, required: false
  private _cloudProviderRegion?: string; 
  public get cloudProviderRegion() {
    return this._cloudProviderRegion;
  }
  public set cloudProviderRegion(value: string | undefined) {
    this._cloudProviderRegion = value;
  }
  public resetCloudProviderRegion() {
    this._cloudProviderRegion = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudProviderRegionInput() {
    return this._cloudProviderRegion;
  }

  // cloud_provider_type - computed: false, optional: true, required: false
  private _cloudProviderType?: string; 
  public get cloudProviderType() {
    return this._cloudProviderType;
  }
  public set cloudProviderType(value: string | undefined) {
    this._cloudProviderType = value;
  }
  public resetCloudProviderType() {
    this._cloudProviderType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cloudProviderTypeInput() {
    return this._cloudProviderType;
  }

  // http_client_retry_backoff_base - computed: false, optional: true, required: false
  private _httpClientRetryBackoffBase?: number; 
  public get httpClientRetryBackoffBase() {
    return this._httpClientRetryBackoffBase;
  }
  public set httpClientRetryBackoffBase(value: number | undefined) {
    this._httpClientRetryBackoffBase = value;
  }
  public resetHttpClientRetryBackoffBase() {
    this._httpClientRetryBackoffBase = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpClientRetryBackoffBaseInput() {
    return this._httpClientRetryBackoffBase;
  }

  // http_client_retry_backoff_multiplier - computed: false, optional: true, required: false
  private _httpClientRetryBackoffMultiplier?: number; 
  public get httpClientRetryBackoffMultiplier() {
    return this._httpClientRetryBackoffMultiplier;
  }
  public set httpClientRetryBackoffMultiplier(value: number | undefined) {
    this._httpClientRetryBackoffMultiplier = value;
  }
  public resetHttpClientRetryBackoffMultiplier() {
    this._httpClientRetryBackoffMultiplier = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpClientRetryBackoffMultiplierInput() {
    return this._httpClientRetryBackoffMultiplier;
  }

  // http_client_retry_enabled - computed: false, optional: true, required: false
  private _httpClientRetryEnabled?: string; 
  public get httpClientRetryEnabled() {
    return this._httpClientRetryEnabled;
  }
  public set httpClientRetryEnabled(value: string | undefined) {
    this._httpClientRetryEnabled = value;
  }
  public resetHttpClientRetryEnabled() {
    this._httpClientRetryEnabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpClientRetryEnabledInput() {
    return this._httpClientRetryEnabled;
  }

  // http_client_retry_jitter - computed: false, optional: true, required: false
  private _httpClientRetryJitter?: number; 
  public get httpClientRetryJitter() {
    return this._httpClientRetryJitter;
  }
  public set httpClientRetryJitter(value: number | undefined) {
    this._httpClientRetryJitter = value;
  }
  public resetHttpClientRetryJitter() {
    this._httpClientRetryJitter = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpClientRetryJitterInput() {
    return this._httpClientRetryJitter;
  }

  // http_client_retry_max_retries - computed: false, optional: true, required: false
  private _httpClientRetryMaxRetries?: number; 
  public get httpClientRetryMaxRetries() {
    return this._httpClientRetryMaxRetries;
  }
  public set httpClientRetryMaxRetries(value: number | undefined) {
    this._httpClientRetryMaxRetries = value;
  }
  public resetHttpClientRetryMaxRetries() {
    this._httpClientRetryMaxRetries = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpClientRetryMaxRetriesInput() {
    return this._httpClientRetryMaxRetries;
  }

  // http_client_retry_timeout - computed: false, optional: true, required: false
  private _httpClientRetryTimeout?: number; 
  public get httpClientRetryTimeout() {
    return this._httpClientRetryTimeout;
  }
  public set httpClientRetryTimeout(value: number | undefined) {
    this._httpClientRetryTimeout = value;
  }
  public resetHttpClientRetryTimeout() {
    this._httpClientRetryTimeout = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get httpClientRetryTimeoutInput() {
    return this._httpClientRetryTimeout;
  }

  // ignore_tag_keys - computed: false, optional: true, required: false
  private _ignoreTagKeys?: string[]; 
  public get ignoreTagKeys() {
    return this._ignoreTagKeys;
  }
  public set ignoreTagKeys(value: string[] | undefined) {
    this._ignoreTagKeys = value;
  }
  public resetIgnoreTagKeys() {
    this._ignoreTagKeys = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get ignoreTagKeysInput() {
    return this._ignoreTagKeys;
  }

  // org_uuid - computed: false, optional: true, required: false
  private _orgUuid?: string; 
  public get orgUuid() {
    return this._orgUuid;
  }
  public set orgUuid(value: string | undefined) {
    this._orgUuid = value;
  }
  public resetOrgUuid() {
    this._orgUuid = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get orgUuidInput() {
    return this._orgUuid;
  }

  // use_pup - computed: false, optional: true, required: false
  private _usePup?: boolean | cdktn.IResolvable; 
  public get usePup() {
    return this._usePup;
  }
  public set usePup(value: boolean | cdktn.IResolvable | undefined) {
    this._usePup = value;
  }
  public resetUsePup() {
    this._usePup = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usePupInput() {
    return this._usePup;
  }

  // validate - computed: false, optional: true, required: false
  private _validate?: string; 
  public get validate() {
    return this._validate;
  }
  public set validate(value: string | undefined) {
    this._validate = value;
  }
  public resetValidate() {
    this._validate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get validateInput() {
    return this._validate;
  }

  // workload_identity_token_tag - computed: false, optional: true, required: false
  private _workloadIdentityTokenTag?: string; 
  public get workloadIdentityTokenTag() {
    return this._workloadIdentityTokenTag;
  }
  public set workloadIdentityTokenTag(value: string | undefined) {
    this._workloadIdentityTokenTag = value;
  }
  public resetWorkloadIdentityTokenTag() {
    this._workloadIdentityTokenTag = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workloadIdentityTokenTagInput() {
    return this._workloadIdentityTokenTag;
  }

  // alias - computed: false, optional: true, required: false
  private _alias?: string; 
  public get alias() {
    return this._alias;
  }
  public set alias(value: string | undefined) {
    this._alias = value;
  }
  public resetAlias() {
    this._alias = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get aliasInput() {
    return this._alias;
  }

  // default_tags - computed: false, optional: true, required: false
  private _defaultTags?: DatadogProviderDefaultTags; 
  public get defaultTags() {
    return this._defaultTags;
  }
  public set defaultTags(value: DatadogProviderDefaultTags | undefined) {
    this._defaultTags = value;
  }
  public resetDefaultTags() {
    this._defaultTags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get defaultTagsInput() {
    return this._defaultTags;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      api_key: cdktn.stringToTerraform(this._apiKey),
      api_url: cdktn.stringToTerraform(this._apiUrl),
      app_key: cdktn.stringToTerraform(this._appKey),
      aws_access_key_id: cdktn.stringToTerraform(this._awsAccessKeyId),
      aws_secret_access_key: cdktn.stringToTerraform(this._awsSecretAccessKey),
      aws_session_token: cdktn.stringToTerraform(this._awsSessionToken),
      bearer_token: cdktn.stringToTerraform(this._bearerToken),
      cloud_provider_region: cdktn.stringToTerraform(this._cloudProviderRegion),
      cloud_provider_type: cdktn.stringToTerraform(this._cloudProviderType),
      http_client_retry_backoff_base: cdktn.numberToTerraform(this._httpClientRetryBackoffBase),
      http_client_retry_backoff_multiplier: cdktn.numberToTerraform(this._httpClientRetryBackoffMultiplier),
      http_client_retry_enabled: cdktn.stringToTerraform(this._httpClientRetryEnabled),
      http_client_retry_jitter: cdktn.numberToTerraform(this._httpClientRetryJitter),
      http_client_retry_max_retries: cdktn.numberToTerraform(this._httpClientRetryMaxRetries),
      http_client_retry_timeout: cdktn.numberToTerraform(this._httpClientRetryTimeout),
      ignore_tag_keys: cdktn.listMapper(cdktn.stringToTerraform, false)(this._ignoreTagKeys),
      org_uuid: cdktn.stringToTerraform(this._orgUuid),
      use_pup: cdktn.booleanToTerraform(this._usePup),
      validate: cdktn.stringToTerraform(this._validate),
      workload_identity_token_tag: cdktn.stringToTerraform(this._workloadIdentityTokenTag),
      alias: cdktn.stringToTerraform(this._alias),
      default_tags: datadogProviderDefaultTagsToTerraform(this._defaultTags),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      api_key: {
        value: cdktn.stringToHclTerraform(this._apiKey),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      api_url: {
        value: cdktn.stringToHclTerraform(this._apiUrl),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      app_key: {
        value: cdktn.stringToHclTerraform(this._appKey),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      aws_access_key_id: {
        value: cdktn.stringToHclTerraform(this._awsAccessKeyId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      aws_secret_access_key: {
        value: cdktn.stringToHclTerraform(this._awsSecretAccessKey),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      aws_session_token: {
        value: cdktn.stringToHclTerraform(this._awsSessionToken),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      bearer_token: {
        value: cdktn.stringToHclTerraform(this._bearerToken),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      cloud_provider_region: {
        value: cdktn.stringToHclTerraform(this._cloudProviderRegion),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      cloud_provider_type: {
        value: cdktn.stringToHclTerraform(this._cloudProviderType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      http_client_retry_backoff_base: {
        value: cdktn.numberToHclTerraform(this._httpClientRetryBackoffBase),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      http_client_retry_backoff_multiplier: {
        value: cdktn.numberToHclTerraform(this._httpClientRetryBackoffMultiplier),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      http_client_retry_enabled: {
        value: cdktn.stringToHclTerraform(this._httpClientRetryEnabled),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      http_client_retry_jitter: {
        value: cdktn.numberToHclTerraform(this._httpClientRetryJitter),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      http_client_retry_max_retries: {
        value: cdktn.numberToHclTerraform(this._httpClientRetryMaxRetries),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      http_client_retry_timeout: {
        value: cdktn.numberToHclTerraform(this._httpClientRetryTimeout),
        isBlock: false,
        type: "simple",
        storageClassType: "number",
      },
      ignore_tag_keys: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._ignoreTagKeys),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      org_uuid: {
        value: cdktn.stringToHclTerraform(this._orgUuid),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      use_pup: {
        value: cdktn.booleanToHclTerraform(this._usePup),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      validate: {
        value: cdktn.stringToHclTerraform(this._validate),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      workload_identity_token_tag: {
        value: cdktn.stringToHclTerraform(this._workloadIdentityTokenTag),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      alias: {
        value: cdktn.stringToHclTerraform(this._alias),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      default_tags: {
        value: datadogProviderDefaultTagsToHclTerraform(this._defaultTags),
        isBlock: true,
        type: "list",
        storageClassType: "DatadogProviderDefaultTagsList",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
