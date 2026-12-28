# `provider` Submodule <a name="`provider` Submodule" id="@cdktn/provider-datadog.provider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DatadogProvider <a name="DatadogProvider" id="@cdktn/provider-datadog.provider.DatadogProvider"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs | datadog}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer"></a>

```python
from cdktn_provider_datadog import provider

provider.DatadogProvider(
  scope: Construct,
  id: str,
  alias: str = None,
  api_key: str = None,
  api_url: str = None,
  app_key: str = None,
  aws_access_key_id: str = None,
  aws_secret_access_key: str = None,
  aws_session_token: str = None,
  bearer_token: str = None,
  cloud_provider_region: str = None,
  cloud_provider_type: str = None,
  default_tags: DatadogProviderDefaultTags = None,
  http_client_retry_backoff_base: typing.Union[int, float] = None,
  http_client_retry_backoff_multiplier: typing.Union[int, float] = None,
  http_client_retry_enabled: str = None,
  http_client_retry_jitter: typing.Union[int, float] = None,
  http_client_retry_max_retries: typing.Union[int, float] = None,
  http_client_retry_timeout: typing.Union[int, float] = None,
  ignore_tag_keys: typing.List[str] = None,
  org_uuid: str = None,
  use_pup: bool | IResolvable = None,
  validate: str = None,
  workload_identity_token_tag: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.alias">alias</a></code> | <code>str</code> | Alias name. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.apiKey">api_key</a></code> | <code>str</code> | Datadog API key. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.apiUrl">api_url</a></code> | <code>str</code> | The API URL. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.appKey">app_key</a></code> | <code>str</code> | Datadog application key. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.awsAccessKeyId">aws_access_key_id</a></code> | <code>str</code> | An optional explicit AWS access key ID used for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.awsSecretAccessKey">aws_secret_access_key</a></code> | <code>str</code> | An optional explicit AWS secret access key used for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.awsSessionToken">aws_session_token</a></code> | <code>str</code> | An optional AWS session token used with explicit temporary credentials for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.bearerToken">bearer_token</a></code> | <code>str</code> | Datadog credential sent in the `Authorization: Bearer <token>` header. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.cloudProviderRegion">cloud_provider_region</a></code> | <code>str</code> | The cloud provider region specifier; |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.cloudProviderType">cloud_provider_type</a></code> | <code>str</code> | Specifies the cloud provider used for cloud-provider-based authentication, enabling keyless access without API or app keys. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.defaultTags">default_tags</a></code> | <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a></code> | default_tags block. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryBackoffBase">http_client_retry_backoff_base</a></code> | <code>typing.Union[int, float]</code> | The HTTP request retry back off base. Defaults to 2. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryBackoffMultiplier">http_client_retry_backoff_multiplier</a></code> | <code>typing.Union[int, float]</code> | The HTTP request retry back off multiplier. Defaults to 2. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryEnabled">http_client_retry_enabled</a></code> | <code>str</code> | Enables request retries on HTTP status codes 429 and 5xx. Valid values are [`true`, `false`]. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryJitter">http_client_retry_jitter</a></code> | <code>typing.Union[int, float]</code> | The maximum random delay added to each HTTP request retry. Defaults to 0 seconds. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryMaxRetries">http_client_retry_max_retries</a></code> | <code>typing.Union[int, float]</code> | The HTTP request maximum retry number. Defaults to 3. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryTimeout">http_client_retry_timeout</a></code> | <code>typing.Union[int, float]</code> | The HTTP request retry timeout period. Defaults to 60 seconds. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.ignoreTagKeys">ignore_tag_keys</a></code> | <code>typing.List[str]</code> | [Experimental - Monitors and Service Level Objectives only] Tag keys whose drift Terraform should ignore across all resources that support `ignore_tag_keys`. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.orgUuid">org_uuid</a></code> | <code>str</code> | The organization UUID; |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.usePup">use_pup</a></code> | <code>bool \| cdktn.IResolvable</code> | Get a bearer token from the pup CLI (pup auth token) after you run pup auth login, so you don't need to store an API key, application key, or access token. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.validate">validate</a></code> | <code>str</code> | Enables credential validation during provider initialization. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.workloadIdentityTokenTag">workload_identity_token_tag</a></code> | <code>str</code> | Selects the HCP Terraform workload identity token tag for this provider configuration, for example DATADOG_ORG_A selects TFC_WORKLOAD_IDENTITY_TOKEN_DATADOG_ORG_A. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.alias"></a>

- *Type:* str

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#alias | DatadogProvider#alias}

---

##### `api_key`<sup>Optional</sup> <a name="api_key" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.apiKey"></a>

- *Type:* str

Datadog API key.

Required when `validate` is true unless authentication uses AWS WIF, a bearer token, or Terraform Dynamic Provider Credentials. This can also be set via the `DD_API_KEY` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#api_key | DatadogProvider#api_key}

---

##### `api_url`<sup>Optional</sup> <a name="api_url" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.apiUrl"></a>

- *Type:* str

The API URL.

This can also be set via the DD_HOST environment variable, and defaults to `https://api.datadoghq.com`. Note that this URL must not end with the `/api/` path. For example, `https://api.datadoghq.com/` is a correct value, while `https://api.datadoghq.com/api/` is not. And if you're working with "EU" version of Datadog, use `https://api.datadoghq.eu/`. Other Datadog region examples: `https://api.us5.datadoghq.com/`, `https://api.us3.datadoghq.com/` and `https://api.ddog-gov.com/`. See https://docs.datadoghq.com/getting_started/site/ for all available regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#api_url | DatadogProvider#api_url}

---

##### `app_key`<sup>Optional</sup> <a name="app_key" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.appKey"></a>

- *Type:* str

Datadog application key.

Required when `validate` is true unless authentication uses AWS WIF, a bearer token, or Terraform Dynamic Provider Credentials. This can also be set via the `DD_APP_KEY` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#app_key | DatadogProvider#app_key}

---

##### `aws_access_key_id`<sup>Optional</sup> <a name="aws_access_key_id" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.awsAccessKeyId"></a>

- *Type:* str

An optional explicit AWS access key ID used for cloud-provider-based authentication.

This can also be set using the `AWS_ACCESS_KEY_ID` environment variable. When explicit credentials are omitted, the AWS SDK default credential chain is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_access_key_id | DatadogProvider#aws_access_key_id}

---

##### `aws_secret_access_key`<sup>Optional</sup> <a name="aws_secret_access_key" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.awsSecretAccessKey"></a>

- *Type:* str

An optional explicit AWS secret access key used for cloud-provider-based authentication.

This can also be set using the `AWS_SECRET_ACCESS_KEY` environment variable. It must be provided together with `aws_access_key_id`. Omit both fields to use the AWS SDK default credential chain.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_secret_access_key | DatadogProvider#aws_secret_access_key}

---

##### `aws_session_token`<sup>Optional</sup> <a name="aws_session_token" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.awsSessionToken"></a>

- *Type:* str

An optional AWS session token used with explicit temporary credentials for cloud-provider-based authentication.

This can also be set using the `AWS_SESSION_TOKEN` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_session_token | DatadogProvider#aws_session_token}

---

##### `bearer_token`<sup>Optional</sup> <a name="bearer_token" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.bearerToken"></a>

- *Type:* str

Datadog credential sent in the `Authorization: Bearer <token>` header.

Accepts personal access tokens (`ddpat_*`) and service-account access tokens (`ddsat_*`). When set, the provider authenticates with `Authorization: Bearer <token>` instead of the `DD-API-KEY` / `DD-APPLICATION-KEY` headers. This can also be set via the `DD_BEARER_TOKEN` or `DATADOG_BEARER_TOKEN` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#bearer_token | DatadogProvider#bearer_token}

---

##### `cloud_provider_region`<sup>Optional</sup> <a name="cloud_provider_region" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.cloudProviderRegion"></a>

- *Type:* str

The cloud provider region specifier;

used for cloud-provider-based authentication. For example, `us-east-1` for AWS. When omitted for AWS, the region is loaded from the AWS SDK default configuration chain.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#cloud_provider_region | DatadogProvider#cloud_provider_region}

---

##### `cloud_provider_type`<sup>Optional</sup> <a name="cloud_provider_type" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.cloudProviderType"></a>

- *Type:* str

Specifies the cloud provider used for cloud-provider-based authentication, enabling keyless access without API or app keys.

Valid values are [`aws`, `github`]; `github` authenticates from a GitHub Actions job. This can also be set using the `DD_CLOUD_PROVIDER_TYPE` environment variable. This feature is in Preview. If you'd like to enable it for your organization, contact [support](https://docs.datadoghq.com/help/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#cloud_provider_type | DatadogProvider#cloud_provider_type}

---

##### `default_tags`<sup>Optional</sup> <a name="default_tags" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.defaultTags"></a>

- *Type:* <a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a>

default_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#default_tags | DatadogProvider#default_tags}

---

##### `http_client_retry_backoff_base`<sup>Optional</sup> <a name="http_client_retry_backoff_base" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryBackoffBase"></a>

- *Type:* typing.Union[int, float]

The HTTP request retry back off base. Defaults to 2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_backoff_base | DatadogProvider#http_client_retry_backoff_base}

---

##### `http_client_retry_backoff_multiplier`<sup>Optional</sup> <a name="http_client_retry_backoff_multiplier" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryBackoffMultiplier"></a>

- *Type:* typing.Union[int, float]

The HTTP request retry back off multiplier. Defaults to 2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_backoff_multiplier | DatadogProvider#http_client_retry_backoff_multiplier}

---

##### `http_client_retry_enabled`<sup>Optional</sup> <a name="http_client_retry_enabled" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryEnabled"></a>

- *Type:* str

Enables request retries on HTTP status codes 429 and 5xx. Valid values are [`true`, `false`]. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_enabled | DatadogProvider#http_client_retry_enabled}

---

##### `http_client_retry_jitter`<sup>Optional</sup> <a name="http_client_retry_jitter" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryJitter"></a>

- *Type:* typing.Union[int, float]

The maximum random delay added to each HTTP request retry. Defaults to 0 seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_jitter | DatadogProvider#http_client_retry_jitter}

---

##### `http_client_retry_max_retries`<sup>Optional</sup> <a name="http_client_retry_max_retries" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryMaxRetries"></a>

- *Type:* typing.Union[int, float]

The HTTP request maximum retry number. Defaults to 3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_max_retries | DatadogProvider#http_client_retry_max_retries}

---

##### `http_client_retry_timeout`<sup>Optional</sup> <a name="http_client_retry_timeout" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.httpClientRetryTimeout"></a>

- *Type:* typing.Union[int, float]

The HTTP request retry timeout period. Defaults to 60 seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_timeout | DatadogProvider#http_client_retry_timeout}

---

##### `ignore_tag_keys`<sup>Optional</sup> <a name="ignore_tag_keys" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.ignoreTagKeys"></a>

- *Type:* typing.List[str]

[Experimental - Monitors and Service Level Objectives only] Tag keys whose drift Terraform should ignore across all resources that support `ignore_tag_keys`.

A resource's own `ignore_tag_keys` is merged with this list for that resource. Any `:value` suffix is ignored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#ignore_tag_keys | DatadogProvider#ignore_tag_keys}

---

##### `org_uuid`<sup>Optional</sup> <a name="org_uuid" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.orgUuid"></a>

- *Type:* str

The organization UUID;

required for AWS WIF, GitHub Actions WIF, and `use_pup`. Optional for Terraform Dynamic Provider Credentials, but when configured it must match the organization UUID in the token audience. This can also be set using the `DD_ORG_UUID` environment variable. See the [Datadog API documentation](https://docs.datadoghq.com/api/v1/organizations/) for more information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#org_uuid | DatadogProvider#org_uuid}

---

##### `use_pup`<sup>Optional</sup> <a name="use_pup" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.usePup"></a>

- *Type:* bool | cdktn.IResolvable

Get a bearer token from the pup CLI (pup auth token) after you run pup auth login, so you don't need to store an API key, application key, or access token.

Used only when api_key, app_key, bearer_token, cloud provider authentication, and HCP Terraform dynamic provider credentials are all absent. The provider requests a new token when the current one expires, and fails if pup is then logged in as a different user. Requires org_uuid, and every token must belong to that organization. You can also set this with the `DD_USE_PUP` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#use_pup | DatadogProvider#use_pup}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.validate"></a>

- *Type:* str

Enables credential validation during provider initialization.

Valid values are [`true`, `false`]. Default is true. When false, initial credential validation is skipped.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#validate | DatadogProvider#validate}

---

##### `workload_identity_token_tag`<sup>Optional</sup> <a name="workload_identity_token_tag" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.workloadIdentityTokenTag"></a>

- *Type:* str

Selects the HCP Terraform workload identity token tag for this provider configuration, for example DATADOG_ORG_A selects TFC_WORKLOAD_IDENTITY_TOKEN_DATADOG_ORG_A.

When set, that token must be present and have a valid Datadog audience; no other token or environment authentication is used as fallback. Explicit API/application keys, bearer_token, or cloud_provider_type take precedence. When unset or empty, automatically tries the DATADOG tag and then the untagged token. Tags may contain only letters, numbers, and underscores; TYPE is reserved.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#workload_identity_token_tag | DatadogProvider#workload_identity_token_tag}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAlias">reset_alias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetApiKey">reset_api_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetApiUrl">reset_api_url</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAppKey">reset_app_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAwsAccessKeyId">reset_aws_access_key_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAwsSecretAccessKey">reset_aws_secret_access_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAwsSessionToken">reset_aws_session_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetBearerToken">reset_bearer_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetCloudProviderRegion">reset_cloud_provider_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetCloudProviderType">reset_cloud_provider_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetDefaultTags">reset_default_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryBackoffBase">reset_http_client_retry_backoff_base</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryBackoffMultiplier">reset_http_client_retry_backoff_multiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryEnabled">reset_http_client_retry_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryJitter">reset_http_client_retry_jitter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryMaxRetries">reset_http_client_retry_max_retries</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryTimeout">reset_http_client_retry_timeout</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetIgnoreTagKeys">reset_ignore_tag_keys</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetOrgUuid">reset_org_uuid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetUsePup">reset_use_pup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetValidate">reset_validate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetWorkloadIdentityTokenTag">reset_workload_identity_token_tag</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-datadog.provider.DatadogProvider.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.provider.DatadogProvider.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.provider.DatadogProvider.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-datadog.provider.DatadogProvider.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.provider.DatadogProvider.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.provider.DatadogProvider.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-datadog.provider.DatadogProvider.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-datadog.provider.DatadogProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-datadog.provider.DatadogProvider.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-datadog.provider.DatadogProvider.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-datadog.provider.DatadogProvider.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-datadog.provider.DatadogProvider.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `reset_alias` <a name="reset_alias" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAlias"></a>

```python
def reset_alias() -> None
```

##### `reset_api_key` <a name="reset_api_key" id="@cdktn/provider-datadog.provider.DatadogProvider.resetApiKey"></a>

```python
def reset_api_key() -> None
```

##### `reset_api_url` <a name="reset_api_url" id="@cdktn/provider-datadog.provider.DatadogProvider.resetApiUrl"></a>

```python
def reset_api_url() -> None
```

##### `reset_app_key` <a name="reset_app_key" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAppKey"></a>

```python
def reset_app_key() -> None
```

##### `reset_aws_access_key_id` <a name="reset_aws_access_key_id" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAwsAccessKeyId"></a>

```python
def reset_aws_access_key_id() -> None
```

##### `reset_aws_secret_access_key` <a name="reset_aws_secret_access_key" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAwsSecretAccessKey"></a>

```python
def reset_aws_secret_access_key() -> None
```

##### `reset_aws_session_token` <a name="reset_aws_session_token" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAwsSessionToken"></a>

```python
def reset_aws_session_token() -> None
```

##### `reset_bearer_token` <a name="reset_bearer_token" id="@cdktn/provider-datadog.provider.DatadogProvider.resetBearerToken"></a>

```python
def reset_bearer_token() -> None
```

##### `reset_cloud_provider_region` <a name="reset_cloud_provider_region" id="@cdktn/provider-datadog.provider.DatadogProvider.resetCloudProviderRegion"></a>

```python
def reset_cloud_provider_region() -> None
```

##### `reset_cloud_provider_type` <a name="reset_cloud_provider_type" id="@cdktn/provider-datadog.provider.DatadogProvider.resetCloudProviderType"></a>

```python
def reset_cloud_provider_type() -> None
```

##### `reset_default_tags` <a name="reset_default_tags" id="@cdktn/provider-datadog.provider.DatadogProvider.resetDefaultTags"></a>

```python
def reset_default_tags() -> None
```

##### `reset_http_client_retry_backoff_base` <a name="reset_http_client_retry_backoff_base" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryBackoffBase"></a>

```python
def reset_http_client_retry_backoff_base() -> None
```

##### `reset_http_client_retry_backoff_multiplier` <a name="reset_http_client_retry_backoff_multiplier" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryBackoffMultiplier"></a>

```python
def reset_http_client_retry_backoff_multiplier() -> None
```

##### `reset_http_client_retry_enabled` <a name="reset_http_client_retry_enabled" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryEnabled"></a>

```python
def reset_http_client_retry_enabled() -> None
```

##### `reset_http_client_retry_jitter` <a name="reset_http_client_retry_jitter" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryJitter"></a>

```python
def reset_http_client_retry_jitter() -> None
```

##### `reset_http_client_retry_max_retries` <a name="reset_http_client_retry_max_retries" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryMaxRetries"></a>

```python
def reset_http_client_retry_max_retries() -> None
```

##### `reset_http_client_retry_timeout` <a name="reset_http_client_retry_timeout" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryTimeout"></a>

```python
def reset_http_client_retry_timeout() -> None
```

##### `reset_ignore_tag_keys` <a name="reset_ignore_tag_keys" id="@cdktn/provider-datadog.provider.DatadogProvider.resetIgnoreTagKeys"></a>

```python
def reset_ignore_tag_keys() -> None
```

##### `reset_org_uuid` <a name="reset_org_uuid" id="@cdktn/provider-datadog.provider.DatadogProvider.resetOrgUuid"></a>

```python
def reset_org_uuid() -> None
```

##### `reset_use_pup` <a name="reset_use_pup" id="@cdktn/provider-datadog.provider.DatadogProvider.resetUsePup"></a>

```python
def reset_use_pup() -> None
```

##### `reset_validate` <a name="reset_validate" id="@cdktn/provider-datadog.provider.DatadogProvider.resetValidate"></a>

```python
def reset_validate() -> None
```

##### `reset_workload_identity_token_tag` <a name="reset_workload_identity_token_tag" id="@cdktn/provider-datadog.provider.DatadogProvider.resetWorkloadIdentityTokenTag"></a>

```python
def reset_workload_identity_token_tag() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.isTerraformProvider">is_terraform_provider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a DatadogProvider resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-datadog.provider.DatadogProvider.isConstruct"></a>

```python
from cdktn_provider_datadog import provider

provider.DatadogProvider.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.provider.DatadogProvider.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-datadog.provider.DatadogProvider.isTerraformElement"></a>

```python
from cdktn_provider_datadog import provider

provider.DatadogProvider.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.provider.DatadogProvider.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_provider` <a name="is_terraform_provider" id="@cdktn/provider-datadog.provider.DatadogProvider.isTerraformProvider"></a>

```python
from cdktn_provider_datadog import provider

provider.DatadogProvider.is_terraform_provider(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.provider.DatadogProvider.isTerraformProvider.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport"></a>

```python
from cdktn_provider_datadog import provider

provider.DatadogProvider.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a DatadogProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the DatadogProvider to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing DatadogProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DatadogProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.metaAttributes">meta_attributes</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.terraformProviderSource">terraform_provider_source</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.alias">alias</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.aliasInput">alias_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.apiKeyInput">api_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.apiUrlInput">api_url_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.appKeyInput">app_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsAccessKeyIdInput">aws_access_key_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsSecretAccessKeyInput">aws_secret_access_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsSessionTokenInput">aws_session_token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.bearerTokenInput">bearer_token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderRegionInput">cloud_provider_region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderTypeInput">cloud_provider_type_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.defaultTagsInput">default_tags_input</a></code> | <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffBaseInput">http_client_retry_backoff_base_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffMultiplierInput">http_client_retry_backoff_multiplier_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryEnabledInput">http_client_retry_enabled_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryJitterInput">http_client_retry_jitter_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryMaxRetriesInput">http_client_retry_max_retries_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryTimeoutInput">http_client_retry_timeout_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.ignoreTagKeysInput">ignore_tag_keys_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.orgUuidInput">org_uuid_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.usePupInput">use_pup_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.validateInput">validate_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.workloadIdentityTokenTagInput">workload_identity_token_tag_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.apiKey">api_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.apiUrl">api_url</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.appKey">app_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsAccessKeyId">aws_access_key_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsSecretAccessKey">aws_secret_access_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsSessionToken">aws_session_token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.bearerToken">bearer_token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderRegion">cloud_provider_region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderType">cloud_provider_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.defaultTags">default_tags</a></code> | <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffBase">http_client_retry_backoff_base</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffMultiplier">http_client_retry_backoff_multiplier</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryEnabled">http_client_retry_enabled</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryJitter">http_client_retry_jitter</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryMaxRetries">http_client_retry_max_retries</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryTimeout">http_client_retry_timeout</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.ignoreTagKeys">ignore_tag_keys</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.orgUuid">org_uuid</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.usePup">use_pup</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.validate">validate</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.workloadIdentityTokenTag">workload_identity_token_tag</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.provider.DatadogProvider.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.provider.DatadogProvider.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-datadog.provider.DatadogProvider.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `meta_attributes`<sup>Required</sup> <a name="meta_attributes" id="@cdktn/provider-datadog.provider.DatadogProvider.property.metaAttributes"></a>

```python
meta_attributes: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-datadog.provider.DatadogProvider.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-datadog.provider.DatadogProvider.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `terraform_provider_source`<sup>Optional</sup> <a name="terraform_provider_source" id="@cdktn/provider-datadog.provider.DatadogProvider.property.terraformProviderSource"></a>

```python
terraform_provider_source: str
```

- *Type:* str

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-datadog.provider.DatadogProvider.property.alias"></a>

```python
alias: str
```

- *Type:* str

---

##### `alias_input`<sup>Optional</sup> <a name="alias_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.aliasInput"></a>

```python
alias_input: str
```

- *Type:* str

---

##### `api_key_input`<sup>Optional</sup> <a name="api_key_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.apiKeyInput"></a>

```python
api_key_input: str
```

- *Type:* str

---

##### `api_url_input`<sup>Optional</sup> <a name="api_url_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.apiUrlInput"></a>

```python
api_url_input: str
```

- *Type:* str

---

##### `app_key_input`<sup>Optional</sup> <a name="app_key_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.appKeyInput"></a>

```python
app_key_input: str
```

- *Type:* str

---

##### `aws_access_key_id_input`<sup>Optional</sup> <a name="aws_access_key_id_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsAccessKeyIdInput"></a>

```python
aws_access_key_id_input: str
```

- *Type:* str

---

##### `aws_secret_access_key_input`<sup>Optional</sup> <a name="aws_secret_access_key_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsSecretAccessKeyInput"></a>

```python
aws_secret_access_key_input: str
```

- *Type:* str

---

##### `aws_session_token_input`<sup>Optional</sup> <a name="aws_session_token_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsSessionTokenInput"></a>

```python
aws_session_token_input: str
```

- *Type:* str

---

##### `bearer_token_input`<sup>Optional</sup> <a name="bearer_token_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.bearerTokenInput"></a>

```python
bearer_token_input: str
```

- *Type:* str

---

##### `cloud_provider_region_input`<sup>Optional</sup> <a name="cloud_provider_region_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderRegionInput"></a>

```python
cloud_provider_region_input: str
```

- *Type:* str

---

##### `cloud_provider_type_input`<sup>Optional</sup> <a name="cloud_provider_type_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderTypeInput"></a>

```python
cloud_provider_type_input: str
```

- *Type:* str

---

##### `default_tags_input`<sup>Optional</sup> <a name="default_tags_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.defaultTagsInput"></a>

```python
default_tags_input: DatadogProviderDefaultTags
```

- *Type:* <a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a>

---

##### `http_client_retry_backoff_base_input`<sup>Optional</sup> <a name="http_client_retry_backoff_base_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffBaseInput"></a>

```python
http_client_retry_backoff_base_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `http_client_retry_backoff_multiplier_input`<sup>Optional</sup> <a name="http_client_retry_backoff_multiplier_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffMultiplierInput"></a>

```python
http_client_retry_backoff_multiplier_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `http_client_retry_enabled_input`<sup>Optional</sup> <a name="http_client_retry_enabled_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryEnabledInput"></a>

```python
http_client_retry_enabled_input: str
```

- *Type:* str

---

##### `http_client_retry_jitter_input`<sup>Optional</sup> <a name="http_client_retry_jitter_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryJitterInput"></a>

```python
http_client_retry_jitter_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `http_client_retry_max_retries_input`<sup>Optional</sup> <a name="http_client_retry_max_retries_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryMaxRetriesInput"></a>

```python
http_client_retry_max_retries_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `http_client_retry_timeout_input`<sup>Optional</sup> <a name="http_client_retry_timeout_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryTimeoutInput"></a>

```python
http_client_retry_timeout_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `ignore_tag_keys_input`<sup>Optional</sup> <a name="ignore_tag_keys_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.ignoreTagKeysInput"></a>

```python
ignore_tag_keys_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `org_uuid_input`<sup>Optional</sup> <a name="org_uuid_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.orgUuidInput"></a>

```python
org_uuid_input: str
```

- *Type:* str

---

##### `use_pup_input`<sup>Optional</sup> <a name="use_pup_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.usePupInput"></a>

```python
use_pup_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `validate_input`<sup>Optional</sup> <a name="validate_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.validateInput"></a>

```python
validate_input: str
```

- *Type:* str

---

##### `workload_identity_token_tag_input`<sup>Optional</sup> <a name="workload_identity_token_tag_input" id="@cdktn/provider-datadog.provider.DatadogProvider.property.workloadIdentityTokenTagInput"></a>

```python
workload_identity_token_tag_input: str
```

- *Type:* str

---

##### `api_key`<sup>Optional</sup> <a name="api_key" id="@cdktn/provider-datadog.provider.DatadogProvider.property.apiKey"></a>

```python
api_key: str
```

- *Type:* str

---

##### `api_url`<sup>Optional</sup> <a name="api_url" id="@cdktn/provider-datadog.provider.DatadogProvider.property.apiUrl"></a>

```python
api_url: str
```

- *Type:* str

---

##### `app_key`<sup>Optional</sup> <a name="app_key" id="@cdktn/provider-datadog.provider.DatadogProvider.property.appKey"></a>

```python
app_key: str
```

- *Type:* str

---

##### `aws_access_key_id`<sup>Optional</sup> <a name="aws_access_key_id" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsAccessKeyId"></a>

```python
aws_access_key_id: str
```

- *Type:* str

---

##### `aws_secret_access_key`<sup>Optional</sup> <a name="aws_secret_access_key" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsSecretAccessKey"></a>

```python
aws_secret_access_key: str
```

- *Type:* str

---

##### `aws_session_token`<sup>Optional</sup> <a name="aws_session_token" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsSessionToken"></a>

```python
aws_session_token: str
```

- *Type:* str

---

##### `bearer_token`<sup>Optional</sup> <a name="bearer_token" id="@cdktn/provider-datadog.provider.DatadogProvider.property.bearerToken"></a>

```python
bearer_token: str
```

- *Type:* str

---

##### `cloud_provider_region`<sup>Optional</sup> <a name="cloud_provider_region" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderRegion"></a>

```python
cloud_provider_region: str
```

- *Type:* str

---

##### `cloud_provider_type`<sup>Optional</sup> <a name="cloud_provider_type" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderType"></a>

```python
cloud_provider_type: str
```

- *Type:* str

---

##### `default_tags`<sup>Optional</sup> <a name="default_tags" id="@cdktn/provider-datadog.provider.DatadogProvider.property.defaultTags"></a>

```python
default_tags: DatadogProviderDefaultTags
```

- *Type:* <a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a>

---

##### `http_client_retry_backoff_base`<sup>Optional</sup> <a name="http_client_retry_backoff_base" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffBase"></a>

```python
http_client_retry_backoff_base: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `http_client_retry_backoff_multiplier`<sup>Optional</sup> <a name="http_client_retry_backoff_multiplier" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffMultiplier"></a>

```python
http_client_retry_backoff_multiplier: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `http_client_retry_enabled`<sup>Optional</sup> <a name="http_client_retry_enabled" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryEnabled"></a>

```python
http_client_retry_enabled: str
```

- *Type:* str

---

##### `http_client_retry_jitter`<sup>Optional</sup> <a name="http_client_retry_jitter" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryJitter"></a>

```python
http_client_retry_jitter: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `http_client_retry_max_retries`<sup>Optional</sup> <a name="http_client_retry_max_retries" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryMaxRetries"></a>

```python
http_client_retry_max_retries: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `http_client_retry_timeout`<sup>Optional</sup> <a name="http_client_retry_timeout" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryTimeout"></a>

```python
http_client_retry_timeout: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `ignore_tag_keys`<sup>Optional</sup> <a name="ignore_tag_keys" id="@cdktn/provider-datadog.provider.DatadogProvider.property.ignoreTagKeys"></a>

```python
ignore_tag_keys: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `org_uuid`<sup>Optional</sup> <a name="org_uuid" id="@cdktn/provider-datadog.provider.DatadogProvider.property.orgUuid"></a>

```python
org_uuid: str
```

- *Type:* str

---

##### `use_pup`<sup>Optional</sup> <a name="use_pup" id="@cdktn/provider-datadog.provider.DatadogProvider.property.usePup"></a>

```python
use_pup: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-datadog.provider.DatadogProvider.property.validate"></a>

```python
validate: str
```

- *Type:* str

---

##### `workload_identity_token_tag`<sup>Optional</sup> <a name="workload_identity_token_tag" id="@cdktn/provider-datadog.provider.DatadogProvider.property.workloadIdentityTokenTag"></a>

```python
workload_identity_token_tag: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.provider.DatadogProvider.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### DatadogProviderConfig <a name="DatadogProviderConfig" id="@cdktn/provider-datadog.provider.DatadogProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.Initializer"></a>

```python
from cdktn_provider_datadog import provider

provider.DatadogProviderConfig(
  alias: str = None,
  api_key: str = None,
  api_url: str = None,
  app_key: str = None,
  aws_access_key_id: str = None,
  aws_secret_access_key: str = None,
  aws_session_token: str = None,
  bearer_token: str = None,
  cloud_provider_region: str = None,
  cloud_provider_type: str = None,
  default_tags: DatadogProviderDefaultTags = None,
  http_client_retry_backoff_base: typing.Union[int, float] = None,
  http_client_retry_backoff_multiplier: typing.Union[int, float] = None,
  http_client_retry_enabled: str = None,
  http_client_retry_jitter: typing.Union[int, float] = None,
  http_client_retry_max_retries: typing.Union[int, float] = None,
  http_client_retry_timeout: typing.Union[int, float] = None,
  ignore_tag_keys: typing.List[str] = None,
  org_uuid: str = None,
  use_pup: bool | IResolvable = None,
  validate: str = None,
  workload_identity_token_tag: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.alias">alias</a></code> | <code>str</code> | Alias name. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.apiKey">api_key</a></code> | <code>str</code> | Datadog API key. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.apiUrl">api_url</a></code> | <code>str</code> | The API URL. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.appKey">app_key</a></code> | <code>str</code> | Datadog application key. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsAccessKeyId">aws_access_key_id</a></code> | <code>str</code> | An optional explicit AWS access key ID used for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsSecretAccessKey">aws_secret_access_key</a></code> | <code>str</code> | An optional explicit AWS secret access key used for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsSessionToken">aws_session_token</a></code> | <code>str</code> | An optional AWS session token used with explicit temporary credentials for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.bearerToken">bearer_token</a></code> | <code>str</code> | Datadog credential sent in the `Authorization: Bearer <token>` header. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.cloudProviderRegion">cloud_provider_region</a></code> | <code>str</code> | The cloud provider region specifier; |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.cloudProviderType">cloud_provider_type</a></code> | <code>str</code> | Specifies the cloud provider used for cloud-provider-based authentication, enabling keyless access without API or app keys. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.defaultTags">default_tags</a></code> | <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a></code> | default_tags block. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryBackoffBase">http_client_retry_backoff_base</a></code> | <code>typing.Union[int, float]</code> | The HTTP request retry back off base. Defaults to 2. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryBackoffMultiplier">http_client_retry_backoff_multiplier</a></code> | <code>typing.Union[int, float]</code> | The HTTP request retry back off multiplier. Defaults to 2. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryEnabled">http_client_retry_enabled</a></code> | <code>str</code> | Enables request retries on HTTP status codes 429 and 5xx. Valid values are [`true`, `false`]. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryJitter">http_client_retry_jitter</a></code> | <code>typing.Union[int, float]</code> | The maximum random delay added to each HTTP request retry. Defaults to 0 seconds. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryMaxRetries">http_client_retry_max_retries</a></code> | <code>typing.Union[int, float]</code> | The HTTP request maximum retry number. Defaults to 3. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryTimeout">http_client_retry_timeout</a></code> | <code>typing.Union[int, float]</code> | The HTTP request retry timeout period. Defaults to 60 seconds. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.ignoreTagKeys">ignore_tag_keys</a></code> | <code>typing.List[str]</code> | [Experimental - Monitors and Service Level Objectives only] Tag keys whose drift Terraform should ignore across all resources that support `ignore_tag_keys`. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.orgUuid">org_uuid</a></code> | <code>str</code> | The organization UUID; |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.usePup">use_pup</a></code> | <code>bool \| cdktn.IResolvable</code> | Get a bearer token from the pup CLI (pup auth token) after you run pup auth login, so you don't need to store an API key, application key, or access token. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.validate">validate</a></code> | <code>str</code> | Enables credential validation during provider initialization. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.workloadIdentityTokenTag">workload_identity_token_tag</a></code> | <code>str</code> | Selects the HCP Terraform workload identity token tag for this provider configuration, for example DATADOG_ORG_A selects TFC_WORKLOAD_IDENTITY_TOKEN_DATADOG_ORG_A. |

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.alias"></a>

```python
alias: str
```

- *Type:* str

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#alias | DatadogProvider#alias}

---

##### `api_key`<sup>Optional</sup> <a name="api_key" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.apiKey"></a>

```python
api_key: str
```

- *Type:* str

Datadog API key.

Required when `validate` is true unless authentication uses AWS WIF, a bearer token, or Terraform Dynamic Provider Credentials. This can also be set via the `DD_API_KEY` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#api_key | DatadogProvider#api_key}

---

##### `api_url`<sup>Optional</sup> <a name="api_url" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.apiUrl"></a>

```python
api_url: str
```

- *Type:* str

The API URL.

This can also be set via the DD_HOST environment variable, and defaults to `https://api.datadoghq.com`. Note that this URL must not end with the `/api/` path. For example, `https://api.datadoghq.com/` is a correct value, while `https://api.datadoghq.com/api/` is not. And if you're working with "EU" version of Datadog, use `https://api.datadoghq.eu/`. Other Datadog region examples: `https://api.us5.datadoghq.com/`, `https://api.us3.datadoghq.com/` and `https://api.ddog-gov.com/`. See https://docs.datadoghq.com/getting_started/site/ for all available regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#api_url | DatadogProvider#api_url}

---

##### `app_key`<sup>Optional</sup> <a name="app_key" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.appKey"></a>

```python
app_key: str
```

- *Type:* str

Datadog application key.

Required when `validate` is true unless authentication uses AWS WIF, a bearer token, or Terraform Dynamic Provider Credentials. This can also be set via the `DD_APP_KEY` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#app_key | DatadogProvider#app_key}

---

##### `aws_access_key_id`<sup>Optional</sup> <a name="aws_access_key_id" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsAccessKeyId"></a>

```python
aws_access_key_id: str
```

- *Type:* str

An optional explicit AWS access key ID used for cloud-provider-based authentication.

This can also be set using the `AWS_ACCESS_KEY_ID` environment variable. When explicit credentials are omitted, the AWS SDK default credential chain is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_access_key_id | DatadogProvider#aws_access_key_id}

---

##### `aws_secret_access_key`<sup>Optional</sup> <a name="aws_secret_access_key" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsSecretAccessKey"></a>

```python
aws_secret_access_key: str
```

- *Type:* str

An optional explicit AWS secret access key used for cloud-provider-based authentication.

This can also be set using the `AWS_SECRET_ACCESS_KEY` environment variable. It must be provided together with `aws_access_key_id`. Omit both fields to use the AWS SDK default credential chain.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_secret_access_key | DatadogProvider#aws_secret_access_key}

---

##### `aws_session_token`<sup>Optional</sup> <a name="aws_session_token" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsSessionToken"></a>

```python
aws_session_token: str
```

- *Type:* str

An optional AWS session token used with explicit temporary credentials for cloud-provider-based authentication.

This can also be set using the `AWS_SESSION_TOKEN` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_session_token | DatadogProvider#aws_session_token}

---

##### `bearer_token`<sup>Optional</sup> <a name="bearer_token" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.bearerToken"></a>

```python
bearer_token: str
```

- *Type:* str

Datadog credential sent in the `Authorization: Bearer <token>` header.

Accepts personal access tokens (`ddpat_*`) and service-account access tokens (`ddsat_*`). When set, the provider authenticates with `Authorization: Bearer <token>` instead of the `DD-API-KEY` / `DD-APPLICATION-KEY` headers. This can also be set via the `DD_BEARER_TOKEN` or `DATADOG_BEARER_TOKEN` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#bearer_token | DatadogProvider#bearer_token}

---

##### `cloud_provider_region`<sup>Optional</sup> <a name="cloud_provider_region" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.cloudProviderRegion"></a>

```python
cloud_provider_region: str
```

- *Type:* str

The cloud provider region specifier;

used for cloud-provider-based authentication. For example, `us-east-1` for AWS. When omitted for AWS, the region is loaded from the AWS SDK default configuration chain.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#cloud_provider_region | DatadogProvider#cloud_provider_region}

---

##### `cloud_provider_type`<sup>Optional</sup> <a name="cloud_provider_type" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.cloudProviderType"></a>

```python
cloud_provider_type: str
```

- *Type:* str

Specifies the cloud provider used for cloud-provider-based authentication, enabling keyless access without API or app keys.

Valid values are [`aws`, `github`]; `github` authenticates from a GitHub Actions job. This can also be set using the `DD_CLOUD_PROVIDER_TYPE` environment variable. This feature is in Preview. If you'd like to enable it for your organization, contact [support](https://docs.datadoghq.com/help/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#cloud_provider_type | DatadogProvider#cloud_provider_type}

---

##### `default_tags`<sup>Optional</sup> <a name="default_tags" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.defaultTags"></a>

```python
default_tags: DatadogProviderDefaultTags
```

- *Type:* <a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a>

default_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#default_tags | DatadogProvider#default_tags}

---

##### `http_client_retry_backoff_base`<sup>Optional</sup> <a name="http_client_retry_backoff_base" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryBackoffBase"></a>

```python
http_client_retry_backoff_base: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The HTTP request retry back off base. Defaults to 2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_backoff_base | DatadogProvider#http_client_retry_backoff_base}

---

##### `http_client_retry_backoff_multiplier`<sup>Optional</sup> <a name="http_client_retry_backoff_multiplier" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryBackoffMultiplier"></a>

```python
http_client_retry_backoff_multiplier: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The HTTP request retry back off multiplier. Defaults to 2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_backoff_multiplier | DatadogProvider#http_client_retry_backoff_multiplier}

---

##### `http_client_retry_enabled`<sup>Optional</sup> <a name="http_client_retry_enabled" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryEnabled"></a>

```python
http_client_retry_enabled: str
```

- *Type:* str

Enables request retries on HTTP status codes 429 and 5xx. Valid values are [`true`, `false`]. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_enabled | DatadogProvider#http_client_retry_enabled}

---

##### `http_client_retry_jitter`<sup>Optional</sup> <a name="http_client_retry_jitter" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryJitter"></a>

```python
http_client_retry_jitter: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum random delay added to each HTTP request retry. Defaults to 0 seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_jitter | DatadogProvider#http_client_retry_jitter}

---

##### `http_client_retry_max_retries`<sup>Optional</sup> <a name="http_client_retry_max_retries" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryMaxRetries"></a>

```python
http_client_retry_max_retries: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The HTTP request maximum retry number. Defaults to 3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_max_retries | DatadogProvider#http_client_retry_max_retries}

---

##### `http_client_retry_timeout`<sup>Optional</sup> <a name="http_client_retry_timeout" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryTimeout"></a>

```python
http_client_retry_timeout: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The HTTP request retry timeout period. Defaults to 60 seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_timeout | DatadogProvider#http_client_retry_timeout}

---

##### `ignore_tag_keys`<sup>Optional</sup> <a name="ignore_tag_keys" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.ignoreTagKeys"></a>

```python
ignore_tag_keys: typing.List[str]
```

- *Type:* typing.List[str]

[Experimental - Monitors and Service Level Objectives only] Tag keys whose drift Terraform should ignore across all resources that support `ignore_tag_keys`.

A resource's own `ignore_tag_keys` is merged with this list for that resource. Any `:value` suffix is ignored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#ignore_tag_keys | DatadogProvider#ignore_tag_keys}

---

##### `org_uuid`<sup>Optional</sup> <a name="org_uuid" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.orgUuid"></a>

```python
org_uuid: str
```

- *Type:* str

The organization UUID;

required for AWS WIF, GitHub Actions WIF, and `use_pup`. Optional for Terraform Dynamic Provider Credentials, but when configured it must match the organization UUID in the token audience. This can also be set using the `DD_ORG_UUID` environment variable. See the [Datadog API documentation](https://docs.datadoghq.com/api/v1/organizations/) for more information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#org_uuid | DatadogProvider#org_uuid}

---

##### `use_pup`<sup>Optional</sup> <a name="use_pup" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.usePup"></a>

```python
use_pup: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Get a bearer token from the pup CLI (pup auth token) after you run pup auth login, so you don't need to store an API key, application key, or access token.

Used only when api_key, app_key, bearer_token, cloud provider authentication, and HCP Terraform dynamic provider credentials are all absent. The provider requests a new token when the current one expires, and fails if pup is then logged in as a different user. Requires org_uuid, and every token must belong to that organization. You can also set this with the `DD_USE_PUP` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#use_pup | DatadogProvider#use_pup}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.validate"></a>

```python
validate: str
```

- *Type:* str

Enables credential validation during provider initialization.

Valid values are [`true`, `false`]. Default is true. When false, initial credential validation is skipped.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#validate | DatadogProvider#validate}

---

##### `workload_identity_token_tag`<sup>Optional</sup> <a name="workload_identity_token_tag" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.workloadIdentityTokenTag"></a>

```python
workload_identity_token_tag: str
```

- *Type:* str

Selects the HCP Terraform workload identity token tag for this provider configuration, for example DATADOG_ORG_A selects TFC_WORKLOAD_IDENTITY_TOKEN_DATADOG_ORG_A.

When set, that token must be present and have a valid Datadog audience; no other token or environment authentication is used as fallback. Explicit API/application keys, bearer_token, or cloud_provider_type take precedence. When unset or empty, automatically tries the DATADOG tag and then the untagged token. Tags may contain only letters, numbers, and underscores; TYPE is reserved.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#workload_identity_token_tag | DatadogProvider#workload_identity_token_tag}

---

### DatadogProviderDefaultTags <a name="DatadogProviderDefaultTags" id="@cdktn/provider-datadog.provider.DatadogProviderDefaultTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.provider.DatadogProviderDefaultTags.Initializer"></a>

```python
from cdktn_provider_datadog import provider

provider.DatadogProviderDefaultTags(
  tags: typing.Mapping[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | [Experimental - Action Connections, Logs Indexes, Logs Pipelines, Monitors, Security Monitoring Rules, and Service Level Objectives only] Resource tags to be applied by default across all resources. |

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.provider.DatadogProviderDefaultTags.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

[Experimental - Action Connections, Logs Indexes, Logs Pipelines, Monitors, Security Monitoring Rules, and Service Level Objectives only] Resource tags to be applied by default across all resources.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#tags | DatadogProvider#tags}

---



