# `provider` Submodule <a name="`provider` Submodule" id="@cdktn/provider-datadog.provider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DatadogProvider <a name="DatadogProvider" id="@cdktn/provider-datadog.provider.DatadogProvider"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs | datadog}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-datadog'

new provider.DatadogProvider(scope: Construct, id: string, config?: DatadogProviderConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig">DatadogProviderConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-datadog.provider.DatadogProvider.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig">DatadogProviderConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAlias">resetAlias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetApiKey">resetApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetApiUrl">resetApiUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAppKey">resetAppKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAwsAccessKeyId">resetAwsAccessKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAwsSecretAccessKey">resetAwsSecretAccessKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetAwsSessionToken">resetAwsSessionToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetBearerToken">resetBearerToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetCloudProviderRegion">resetCloudProviderRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetCloudProviderType">resetCloudProviderType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetDefaultTags">resetDefaultTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryBackoffBase">resetHttpClientRetryBackoffBase</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryBackoffMultiplier">resetHttpClientRetryBackoffMultiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryEnabled">resetHttpClientRetryEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryJitter">resetHttpClientRetryJitter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryMaxRetries">resetHttpClientRetryMaxRetries</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryTimeout">resetHttpClientRetryTimeout</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetIgnoreTagKeys">resetIgnoreTagKeys</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetOrgUuid">resetOrgUuid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetUsePup">resetUsePup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetValidate">resetValidate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.resetWorkloadIdentityTokenTag">resetWorkloadIdentityTokenTag</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.provider.DatadogProvider.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.provider.DatadogProvider.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.provider.DatadogProvider.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.provider.DatadogProvider.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.provider.DatadogProvider.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.provider.DatadogProvider.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.provider.DatadogProvider.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.provider.DatadogProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.provider.DatadogProvider.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.provider.DatadogProvider.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.provider.DatadogProvider.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.provider.DatadogProvider.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `resetAlias` <a name="resetAlias" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAlias"></a>

```typescript
public resetAlias(): void
```

##### `resetApiKey` <a name="resetApiKey" id="@cdktn/provider-datadog.provider.DatadogProvider.resetApiKey"></a>

```typescript
public resetApiKey(): void
```

##### `resetApiUrl` <a name="resetApiUrl" id="@cdktn/provider-datadog.provider.DatadogProvider.resetApiUrl"></a>

```typescript
public resetApiUrl(): void
```

##### `resetAppKey` <a name="resetAppKey" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAppKey"></a>

```typescript
public resetAppKey(): void
```

##### `resetAwsAccessKeyId` <a name="resetAwsAccessKeyId" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAwsAccessKeyId"></a>

```typescript
public resetAwsAccessKeyId(): void
```

##### `resetAwsSecretAccessKey` <a name="resetAwsSecretAccessKey" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAwsSecretAccessKey"></a>

```typescript
public resetAwsSecretAccessKey(): void
```

##### `resetAwsSessionToken` <a name="resetAwsSessionToken" id="@cdktn/provider-datadog.provider.DatadogProvider.resetAwsSessionToken"></a>

```typescript
public resetAwsSessionToken(): void
```

##### `resetBearerToken` <a name="resetBearerToken" id="@cdktn/provider-datadog.provider.DatadogProvider.resetBearerToken"></a>

```typescript
public resetBearerToken(): void
```

##### `resetCloudProviderRegion` <a name="resetCloudProviderRegion" id="@cdktn/provider-datadog.provider.DatadogProvider.resetCloudProviderRegion"></a>

```typescript
public resetCloudProviderRegion(): void
```

##### `resetCloudProviderType` <a name="resetCloudProviderType" id="@cdktn/provider-datadog.provider.DatadogProvider.resetCloudProviderType"></a>

```typescript
public resetCloudProviderType(): void
```

##### `resetDefaultTags` <a name="resetDefaultTags" id="@cdktn/provider-datadog.provider.DatadogProvider.resetDefaultTags"></a>

```typescript
public resetDefaultTags(): void
```

##### `resetHttpClientRetryBackoffBase` <a name="resetHttpClientRetryBackoffBase" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryBackoffBase"></a>

```typescript
public resetHttpClientRetryBackoffBase(): void
```

##### `resetHttpClientRetryBackoffMultiplier` <a name="resetHttpClientRetryBackoffMultiplier" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryBackoffMultiplier"></a>

```typescript
public resetHttpClientRetryBackoffMultiplier(): void
```

##### `resetHttpClientRetryEnabled` <a name="resetHttpClientRetryEnabled" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryEnabled"></a>

```typescript
public resetHttpClientRetryEnabled(): void
```

##### `resetHttpClientRetryJitter` <a name="resetHttpClientRetryJitter" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryJitter"></a>

```typescript
public resetHttpClientRetryJitter(): void
```

##### `resetHttpClientRetryMaxRetries` <a name="resetHttpClientRetryMaxRetries" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryMaxRetries"></a>

```typescript
public resetHttpClientRetryMaxRetries(): void
```

##### `resetHttpClientRetryTimeout` <a name="resetHttpClientRetryTimeout" id="@cdktn/provider-datadog.provider.DatadogProvider.resetHttpClientRetryTimeout"></a>

```typescript
public resetHttpClientRetryTimeout(): void
```

##### `resetIgnoreTagKeys` <a name="resetIgnoreTagKeys" id="@cdktn/provider-datadog.provider.DatadogProvider.resetIgnoreTagKeys"></a>

```typescript
public resetIgnoreTagKeys(): void
```

##### `resetOrgUuid` <a name="resetOrgUuid" id="@cdktn/provider-datadog.provider.DatadogProvider.resetOrgUuid"></a>

```typescript
public resetOrgUuid(): void
```

##### `resetUsePup` <a name="resetUsePup" id="@cdktn/provider-datadog.provider.DatadogProvider.resetUsePup"></a>

```typescript
public resetUsePup(): void
```

##### `resetValidate` <a name="resetValidate" id="@cdktn/provider-datadog.provider.DatadogProvider.resetValidate"></a>

```typescript
public resetValidate(): void
```

##### `resetWorkloadIdentityTokenTag` <a name="resetWorkloadIdentityTokenTag" id="@cdktn/provider-datadog.provider.DatadogProvider.resetWorkloadIdentityTokenTag"></a>

```typescript
public resetWorkloadIdentityTokenTag(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.isTerraformProvider">isTerraformProvider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DatadogProvider resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.provider.DatadogProvider.isConstruct"></a>

```typescript
import { provider } from '@cdktn/provider-datadog'

provider.DatadogProvider.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.provider.DatadogProvider.isTerraformElement"></a>

```typescript
import { provider } from '@cdktn/provider-datadog'

provider.DatadogProvider.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.provider.DatadogProvider.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformProvider` <a name="isTerraformProvider" id="@cdktn/provider-datadog.provider.DatadogProvider.isTerraformProvider"></a>

```typescript
import { provider } from '@cdktn/provider-datadog'

provider.DatadogProvider.isTerraformProvider(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.provider.DatadogProvider.isTerraformProvider.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport"></a>

```typescript
import { provider } from '@cdktn/provider-datadog'

provider.DatadogProvider.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DatadogProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DatadogProvider to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.provider.DatadogProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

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
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.metaAttributes">metaAttributes</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.terraformProviderSource">terraformProviderSource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.alias">alias</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.aliasInput">aliasInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.apiKeyInput">apiKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.apiUrlInput">apiUrlInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.appKeyInput">appKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsAccessKeyIdInput">awsAccessKeyIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsSecretAccessKeyInput">awsSecretAccessKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsSessionTokenInput">awsSessionTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.bearerTokenInput">bearerTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderRegionInput">cloudProviderRegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderTypeInput">cloudProviderTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.defaultTagsInput">defaultTagsInput</a></code> | <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffBaseInput">httpClientRetryBackoffBaseInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffMultiplierInput">httpClientRetryBackoffMultiplierInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryEnabledInput">httpClientRetryEnabledInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryJitterInput">httpClientRetryJitterInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryMaxRetriesInput">httpClientRetryMaxRetriesInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryTimeoutInput">httpClientRetryTimeoutInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.ignoreTagKeysInput">ignoreTagKeysInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.orgUuidInput">orgUuidInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.usePupInput">usePupInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.validateInput">validateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.workloadIdentityTokenTagInput">workloadIdentityTokenTagInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.apiKey">apiKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.apiUrl">apiUrl</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.appKey">appKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsAccessKeyId">awsAccessKeyId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsSecretAccessKey">awsSecretAccessKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.awsSessionToken">awsSessionToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.bearerToken">bearerToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderRegion">cloudProviderRegion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderType">cloudProviderType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.defaultTags">defaultTags</a></code> | <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffBase">httpClientRetryBackoffBase</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffMultiplier">httpClientRetryBackoffMultiplier</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryEnabled">httpClientRetryEnabled</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryJitter">httpClientRetryJitter</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryMaxRetries">httpClientRetryMaxRetries</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryTimeout">httpClientRetryTimeout</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.ignoreTagKeys">ignoreTagKeys</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.orgUuid">orgUuid</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.usePup">usePup</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.validate">validate</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.workloadIdentityTokenTag">workloadIdentityTokenTag</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.provider.DatadogProvider.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.provider.DatadogProvider.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.provider.DatadogProvider.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `metaAttributes`<sup>Required</sup> <a name="metaAttributes" id="@cdktn/provider-datadog.provider.DatadogProvider.property.metaAttributes"></a>

```typescript
public readonly metaAttributes: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.provider.DatadogProvider.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.provider.DatadogProvider.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `terraformProviderSource`<sup>Optional</sup> <a name="terraformProviderSource" id="@cdktn/provider-datadog.provider.DatadogProvider.property.terraformProviderSource"></a>

```typescript
public readonly terraformProviderSource: string;
```

- *Type:* string

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-datadog.provider.DatadogProvider.property.alias"></a>

```typescript
public readonly alias: string;
```

- *Type:* string

---

##### `aliasInput`<sup>Optional</sup> <a name="aliasInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.aliasInput"></a>

```typescript
public readonly aliasInput: string;
```

- *Type:* string

---

##### `apiKeyInput`<sup>Optional</sup> <a name="apiKeyInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.apiKeyInput"></a>

```typescript
public readonly apiKeyInput: string;
```

- *Type:* string

---

##### `apiUrlInput`<sup>Optional</sup> <a name="apiUrlInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.apiUrlInput"></a>

```typescript
public readonly apiUrlInput: string;
```

- *Type:* string

---

##### `appKeyInput`<sup>Optional</sup> <a name="appKeyInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.appKeyInput"></a>

```typescript
public readonly appKeyInput: string;
```

- *Type:* string

---

##### `awsAccessKeyIdInput`<sup>Optional</sup> <a name="awsAccessKeyIdInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsAccessKeyIdInput"></a>

```typescript
public readonly awsAccessKeyIdInput: string;
```

- *Type:* string

---

##### `awsSecretAccessKeyInput`<sup>Optional</sup> <a name="awsSecretAccessKeyInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsSecretAccessKeyInput"></a>

```typescript
public readonly awsSecretAccessKeyInput: string;
```

- *Type:* string

---

##### `awsSessionTokenInput`<sup>Optional</sup> <a name="awsSessionTokenInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsSessionTokenInput"></a>

```typescript
public readonly awsSessionTokenInput: string;
```

- *Type:* string

---

##### `bearerTokenInput`<sup>Optional</sup> <a name="bearerTokenInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.bearerTokenInput"></a>

```typescript
public readonly bearerTokenInput: string;
```

- *Type:* string

---

##### `cloudProviderRegionInput`<sup>Optional</sup> <a name="cloudProviderRegionInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderRegionInput"></a>

```typescript
public readonly cloudProviderRegionInput: string;
```

- *Type:* string

---

##### `cloudProviderTypeInput`<sup>Optional</sup> <a name="cloudProviderTypeInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderTypeInput"></a>

```typescript
public readonly cloudProviderTypeInput: string;
```

- *Type:* string

---

##### `defaultTagsInput`<sup>Optional</sup> <a name="defaultTagsInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.defaultTagsInput"></a>

```typescript
public readonly defaultTagsInput: DatadogProviderDefaultTags;
```

- *Type:* <a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a>

---

##### `httpClientRetryBackoffBaseInput`<sup>Optional</sup> <a name="httpClientRetryBackoffBaseInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffBaseInput"></a>

```typescript
public readonly httpClientRetryBackoffBaseInput: number;
```

- *Type:* number

---

##### `httpClientRetryBackoffMultiplierInput`<sup>Optional</sup> <a name="httpClientRetryBackoffMultiplierInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffMultiplierInput"></a>

```typescript
public readonly httpClientRetryBackoffMultiplierInput: number;
```

- *Type:* number

---

##### `httpClientRetryEnabledInput`<sup>Optional</sup> <a name="httpClientRetryEnabledInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryEnabledInput"></a>

```typescript
public readonly httpClientRetryEnabledInput: string;
```

- *Type:* string

---

##### `httpClientRetryJitterInput`<sup>Optional</sup> <a name="httpClientRetryJitterInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryJitterInput"></a>

```typescript
public readonly httpClientRetryJitterInput: number;
```

- *Type:* number

---

##### `httpClientRetryMaxRetriesInput`<sup>Optional</sup> <a name="httpClientRetryMaxRetriesInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryMaxRetriesInput"></a>

```typescript
public readonly httpClientRetryMaxRetriesInput: number;
```

- *Type:* number

---

##### `httpClientRetryTimeoutInput`<sup>Optional</sup> <a name="httpClientRetryTimeoutInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryTimeoutInput"></a>

```typescript
public readonly httpClientRetryTimeoutInput: number;
```

- *Type:* number

---

##### `ignoreTagKeysInput`<sup>Optional</sup> <a name="ignoreTagKeysInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.ignoreTagKeysInput"></a>

```typescript
public readonly ignoreTagKeysInput: string[];
```

- *Type:* string[]

---

##### `orgUuidInput`<sup>Optional</sup> <a name="orgUuidInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.orgUuidInput"></a>

```typescript
public readonly orgUuidInput: string;
```

- *Type:* string

---

##### `usePupInput`<sup>Optional</sup> <a name="usePupInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.usePupInput"></a>

```typescript
public readonly usePupInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `validateInput`<sup>Optional</sup> <a name="validateInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.validateInput"></a>

```typescript
public readonly validateInput: string;
```

- *Type:* string

---

##### `workloadIdentityTokenTagInput`<sup>Optional</sup> <a name="workloadIdentityTokenTagInput" id="@cdktn/provider-datadog.provider.DatadogProvider.property.workloadIdentityTokenTagInput"></a>

```typescript
public readonly workloadIdentityTokenTagInput: string;
```

- *Type:* string

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.provider.DatadogProvider.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

---

##### `apiUrl`<sup>Optional</sup> <a name="apiUrl" id="@cdktn/provider-datadog.provider.DatadogProvider.property.apiUrl"></a>

```typescript
public readonly apiUrl: string;
```

- *Type:* string

---

##### `appKey`<sup>Optional</sup> <a name="appKey" id="@cdktn/provider-datadog.provider.DatadogProvider.property.appKey"></a>

```typescript
public readonly appKey: string;
```

- *Type:* string

---

##### `awsAccessKeyId`<sup>Optional</sup> <a name="awsAccessKeyId" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsAccessKeyId"></a>

```typescript
public readonly awsAccessKeyId: string;
```

- *Type:* string

---

##### `awsSecretAccessKey`<sup>Optional</sup> <a name="awsSecretAccessKey" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsSecretAccessKey"></a>

```typescript
public readonly awsSecretAccessKey: string;
```

- *Type:* string

---

##### `awsSessionToken`<sup>Optional</sup> <a name="awsSessionToken" id="@cdktn/provider-datadog.provider.DatadogProvider.property.awsSessionToken"></a>

```typescript
public readonly awsSessionToken: string;
```

- *Type:* string

---

##### `bearerToken`<sup>Optional</sup> <a name="bearerToken" id="@cdktn/provider-datadog.provider.DatadogProvider.property.bearerToken"></a>

```typescript
public readonly bearerToken: string;
```

- *Type:* string

---

##### `cloudProviderRegion`<sup>Optional</sup> <a name="cloudProviderRegion" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderRegion"></a>

```typescript
public readonly cloudProviderRegion: string;
```

- *Type:* string

---

##### `cloudProviderType`<sup>Optional</sup> <a name="cloudProviderType" id="@cdktn/provider-datadog.provider.DatadogProvider.property.cloudProviderType"></a>

```typescript
public readonly cloudProviderType: string;
```

- *Type:* string

---

##### `defaultTags`<sup>Optional</sup> <a name="defaultTags" id="@cdktn/provider-datadog.provider.DatadogProvider.property.defaultTags"></a>

```typescript
public readonly defaultTags: DatadogProviderDefaultTags;
```

- *Type:* <a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a>

---

##### `httpClientRetryBackoffBase`<sup>Optional</sup> <a name="httpClientRetryBackoffBase" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffBase"></a>

```typescript
public readonly httpClientRetryBackoffBase: number;
```

- *Type:* number

---

##### `httpClientRetryBackoffMultiplier`<sup>Optional</sup> <a name="httpClientRetryBackoffMultiplier" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryBackoffMultiplier"></a>

```typescript
public readonly httpClientRetryBackoffMultiplier: number;
```

- *Type:* number

---

##### `httpClientRetryEnabled`<sup>Optional</sup> <a name="httpClientRetryEnabled" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryEnabled"></a>

```typescript
public readonly httpClientRetryEnabled: string;
```

- *Type:* string

---

##### `httpClientRetryJitter`<sup>Optional</sup> <a name="httpClientRetryJitter" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryJitter"></a>

```typescript
public readonly httpClientRetryJitter: number;
```

- *Type:* number

---

##### `httpClientRetryMaxRetries`<sup>Optional</sup> <a name="httpClientRetryMaxRetries" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryMaxRetries"></a>

```typescript
public readonly httpClientRetryMaxRetries: number;
```

- *Type:* number

---

##### `httpClientRetryTimeout`<sup>Optional</sup> <a name="httpClientRetryTimeout" id="@cdktn/provider-datadog.provider.DatadogProvider.property.httpClientRetryTimeout"></a>

```typescript
public readonly httpClientRetryTimeout: number;
```

- *Type:* number

---

##### `ignoreTagKeys`<sup>Optional</sup> <a name="ignoreTagKeys" id="@cdktn/provider-datadog.provider.DatadogProvider.property.ignoreTagKeys"></a>

```typescript
public readonly ignoreTagKeys: string[];
```

- *Type:* string[]

---

##### `orgUuid`<sup>Optional</sup> <a name="orgUuid" id="@cdktn/provider-datadog.provider.DatadogProvider.property.orgUuid"></a>

```typescript
public readonly orgUuid: string;
```

- *Type:* string

---

##### `usePup`<sup>Optional</sup> <a name="usePup" id="@cdktn/provider-datadog.provider.DatadogProvider.property.usePup"></a>

```typescript
public readonly usePup: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-datadog.provider.DatadogProvider.property.validate"></a>

```typescript
public readonly validate: string;
```

- *Type:* string

---

##### `workloadIdentityTokenTag`<sup>Optional</sup> <a name="workloadIdentityTokenTag" id="@cdktn/provider-datadog.provider.DatadogProvider.property.workloadIdentityTokenTag"></a>

```typescript
public readonly workloadIdentityTokenTag: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProvider.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.provider.DatadogProvider.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DatadogProviderConfig <a name="DatadogProviderConfig" id="@cdktn/provider-datadog.provider.DatadogProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-datadog'

const datadogProviderConfig: provider.DatadogProviderConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.alias">alias</a></code> | <code>string</code> | Alias name. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.apiKey">apiKey</a></code> | <code>string</code> | Datadog API key. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.apiUrl">apiUrl</a></code> | <code>string</code> | The API URL. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.appKey">appKey</a></code> | <code>string</code> | Datadog application key. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsAccessKeyId">awsAccessKeyId</a></code> | <code>string</code> | An optional explicit AWS access key ID used for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsSecretAccessKey">awsSecretAccessKey</a></code> | <code>string</code> | An optional explicit AWS secret access key used for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsSessionToken">awsSessionToken</a></code> | <code>string</code> | An optional AWS session token used with explicit temporary credentials for cloud-provider-based authentication. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.bearerToken">bearerToken</a></code> | <code>string</code> | Datadog credential sent in the `Authorization: Bearer <token>` header. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.cloudProviderRegion">cloudProviderRegion</a></code> | <code>string</code> | The cloud provider region specifier; |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.cloudProviderType">cloudProviderType</a></code> | <code>string</code> | Specifies the cloud provider used for cloud-provider-based authentication, enabling keyless access without API or app keys. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.defaultTags">defaultTags</a></code> | <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a></code> | default_tags block. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryBackoffBase">httpClientRetryBackoffBase</a></code> | <code>number</code> | The HTTP request retry back off base. Defaults to 2. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryBackoffMultiplier">httpClientRetryBackoffMultiplier</a></code> | <code>number</code> | The HTTP request retry back off multiplier. Defaults to 2. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryEnabled">httpClientRetryEnabled</a></code> | <code>string</code> | Enables request retries on HTTP status codes 429 and 5xx. Valid values are [`true`, `false`]. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryJitter">httpClientRetryJitter</a></code> | <code>number</code> | The maximum random delay added to each HTTP request retry. Defaults to 0 seconds. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryMaxRetries">httpClientRetryMaxRetries</a></code> | <code>number</code> | The HTTP request maximum retry number. Defaults to 3. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryTimeout">httpClientRetryTimeout</a></code> | <code>number</code> | The HTTP request retry timeout period. Defaults to 60 seconds. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.ignoreTagKeys">ignoreTagKeys</a></code> | <code>string[]</code> | [Experimental - Monitors and Service Level Objectives only] Tag keys whose drift Terraform should ignore across all resources that support `ignore_tag_keys`. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.orgUuid">orgUuid</a></code> | <code>string</code> | The organization UUID; |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.usePup">usePup</a></code> | <code>boolean \| cdktn.IResolvable</code> | Get a bearer token from the pup CLI (pup auth token) after you run pup auth login, so you don't need to store an API key, application key, or access token. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.validate">validate</a></code> | <code>string</code> | Enables credential validation during provider initialization. |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderConfig.property.workloadIdentityTokenTag">workloadIdentityTokenTag</a></code> | <code>string</code> | Selects the HCP Terraform workload identity token tag for this provider configuration, for example DATADOG_ORG_A selects TFC_WORKLOAD_IDENTITY_TOKEN_DATADOG_ORG_A. |

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.alias"></a>

```typescript
public readonly alias: string;
```

- *Type:* string

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#alias | DatadogProvider#alias}

---

##### `apiKey`<sup>Optional</sup> <a name="apiKey" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.apiKey"></a>

```typescript
public readonly apiKey: string;
```

- *Type:* string

Datadog API key.

Required when `validate` is true unless authentication uses AWS WIF, a bearer token, or Terraform Dynamic Provider Credentials. This can also be set via the `DD_API_KEY` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#api_key | DatadogProvider#api_key}

---

##### `apiUrl`<sup>Optional</sup> <a name="apiUrl" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.apiUrl"></a>

```typescript
public readonly apiUrl: string;
```

- *Type:* string

The API URL.

This can also be set via the DD_HOST environment variable, and defaults to `https://api.datadoghq.com`. Note that this URL must not end with the `/api/` path. For example, `https://api.datadoghq.com/` is a correct value, while `https://api.datadoghq.com/api/` is not. And if you're working with "EU" version of Datadog, use `https://api.datadoghq.eu/`. Other Datadog region examples: `https://api.us5.datadoghq.com/`, `https://api.us3.datadoghq.com/` and `https://api.ddog-gov.com/`. See https://docs.datadoghq.com/getting_started/site/ for all available regions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#api_url | DatadogProvider#api_url}

---

##### `appKey`<sup>Optional</sup> <a name="appKey" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.appKey"></a>

```typescript
public readonly appKey: string;
```

- *Type:* string

Datadog application key.

Required when `validate` is true unless authentication uses AWS WIF, a bearer token, or Terraform Dynamic Provider Credentials. This can also be set via the `DD_APP_KEY` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#app_key | DatadogProvider#app_key}

---

##### `awsAccessKeyId`<sup>Optional</sup> <a name="awsAccessKeyId" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsAccessKeyId"></a>

```typescript
public readonly awsAccessKeyId: string;
```

- *Type:* string

An optional explicit AWS access key ID used for cloud-provider-based authentication.

This can also be set using the `AWS_ACCESS_KEY_ID` environment variable. When explicit credentials are omitted, the AWS SDK default credential chain is used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_access_key_id | DatadogProvider#aws_access_key_id}

---

##### `awsSecretAccessKey`<sup>Optional</sup> <a name="awsSecretAccessKey" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsSecretAccessKey"></a>

```typescript
public readonly awsSecretAccessKey: string;
```

- *Type:* string

An optional explicit AWS secret access key used for cloud-provider-based authentication.

This can also be set using the `AWS_SECRET_ACCESS_KEY` environment variable. It must be provided together with `aws_access_key_id`. Omit both fields to use the AWS SDK default credential chain.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_secret_access_key | DatadogProvider#aws_secret_access_key}

---

##### `awsSessionToken`<sup>Optional</sup> <a name="awsSessionToken" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.awsSessionToken"></a>

```typescript
public readonly awsSessionToken: string;
```

- *Type:* string

An optional AWS session token used with explicit temporary credentials for cloud-provider-based authentication.

This can also be set using the `AWS_SESSION_TOKEN` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#aws_session_token | DatadogProvider#aws_session_token}

---

##### `bearerToken`<sup>Optional</sup> <a name="bearerToken" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.bearerToken"></a>

```typescript
public readonly bearerToken: string;
```

- *Type:* string

Datadog credential sent in the `Authorization: Bearer <token>` header.

Accepts personal access tokens (`ddpat_*`) and service-account access tokens (`ddsat_*`). When set, the provider authenticates with `Authorization: Bearer <token>` instead of the `DD-API-KEY` / `DD-APPLICATION-KEY` headers. This can also be set via the `DD_BEARER_TOKEN` or `DATADOG_BEARER_TOKEN` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#bearer_token | DatadogProvider#bearer_token}

---

##### `cloudProviderRegion`<sup>Optional</sup> <a name="cloudProviderRegion" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.cloudProviderRegion"></a>

```typescript
public readonly cloudProviderRegion: string;
```

- *Type:* string

The cloud provider region specifier;

used for cloud-provider-based authentication. For example, `us-east-1` for AWS. When omitted for AWS, the region is loaded from the AWS SDK default configuration chain.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#cloud_provider_region | DatadogProvider#cloud_provider_region}

---

##### `cloudProviderType`<sup>Optional</sup> <a name="cloudProviderType" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.cloudProviderType"></a>

```typescript
public readonly cloudProviderType: string;
```

- *Type:* string

Specifies the cloud provider used for cloud-provider-based authentication, enabling keyless access without API or app keys.

Valid values are [`aws`, `github`]; `github` authenticates from a GitHub Actions job. This can also be set using the `DD_CLOUD_PROVIDER_TYPE` environment variable. This feature is in Preview. If you'd like to enable it for your organization, contact [support](https://docs.datadoghq.com/help/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#cloud_provider_type | DatadogProvider#cloud_provider_type}

---

##### `defaultTags`<sup>Optional</sup> <a name="defaultTags" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.defaultTags"></a>

```typescript
public readonly defaultTags: DatadogProviderDefaultTags;
```

- *Type:* <a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags">DatadogProviderDefaultTags</a>

default_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#default_tags | DatadogProvider#default_tags}

---

##### `httpClientRetryBackoffBase`<sup>Optional</sup> <a name="httpClientRetryBackoffBase" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryBackoffBase"></a>

```typescript
public readonly httpClientRetryBackoffBase: number;
```

- *Type:* number

The HTTP request retry back off base. Defaults to 2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_backoff_base | DatadogProvider#http_client_retry_backoff_base}

---

##### `httpClientRetryBackoffMultiplier`<sup>Optional</sup> <a name="httpClientRetryBackoffMultiplier" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryBackoffMultiplier"></a>

```typescript
public readonly httpClientRetryBackoffMultiplier: number;
```

- *Type:* number

The HTTP request retry back off multiplier. Defaults to 2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_backoff_multiplier | DatadogProvider#http_client_retry_backoff_multiplier}

---

##### `httpClientRetryEnabled`<sup>Optional</sup> <a name="httpClientRetryEnabled" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryEnabled"></a>

```typescript
public readonly httpClientRetryEnabled: string;
```

- *Type:* string

Enables request retries on HTTP status codes 429 and 5xx. Valid values are [`true`, `false`]. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_enabled | DatadogProvider#http_client_retry_enabled}

---

##### `httpClientRetryJitter`<sup>Optional</sup> <a name="httpClientRetryJitter" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryJitter"></a>

```typescript
public readonly httpClientRetryJitter: number;
```

- *Type:* number

The maximum random delay added to each HTTP request retry. Defaults to 0 seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_jitter | DatadogProvider#http_client_retry_jitter}

---

##### `httpClientRetryMaxRetries`<sup>Optional</sup> <a name="httpClientRetryMaxRetries" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryMaxRetries"></a>

```typescript
public readonly httpClientRetryMaxRetries: number;
```

- *Type:* number

The HTTP request maximum retry number. Defaults to 3.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_max_retries | DatadogProvider#http_client_retry_max_retries}

---

##### `httpClientRetryTimeout`<sup>Optional</sup> <a name="httpClientRetryTimeout" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.httpClientRetryTimeout"></a>

```typescript
public readonly httpClientRetryTimeout: number;
```

- *Type:* number

The HTTP request retry timeout period. Defaults to 60 seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#http_client_retry_timeout | DatadogProvider#http_client_retry_timeout}

---

##### `ignoreTagKeys`<sup>Optional</sup> <a name="ignoreTagKeys" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.ignoreTagKeys"></a>

```typescript
public readonly ignoreTagKeys: string[];
```

- *Type:* string[]

[Experimental - Monitors and Service Level Objectives only] Tag keys whose drift Terraform should ignore across all resources that support `ignore_tag_keys`.

A resource's own `ignore_tag_keys` is merged with this list for that resource. Any `:value` suffix is ignored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#ignore_tag_keys | DatadogProvider#ignore_tag_keys}

---

##### `orgUuid`<sup>Optional</sup> <a name="orgUuid" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.orgUuid"></a>

```typescript
public readonly orgUuid: string;
```

- *Type:* string

The organization UUID;

required for AWS WIF, GitHub Actions WIF, and `use_pup`. Optional for Terraform Dynamic Provider Credentials, but when configured it must match the organization UUID in the token audience. This can also be set using the `DD_ORG_UUID` environment variable. See the [Datadog API documentation](https://docs.datadoghq.com/api/v1/organizations/) for more information.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#org_uuid | DatadogProvider#org_uuid}

---

##### `usePup`<sup>Optional</sup> <a name="usePup" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.usePup"></a>

```typescript
public readonly usePup: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Get a bearer token from the pup CLI (pup auth token) after you run pup auth login, so you don't need to store an API key, application key, or access token.

Used only when api_key, app_key, bearer_token, cloud provider authentication, and HCP Terraform dynamic provider credentials are all absent. The provider requests a new token when the current one expires, and fails if pup is then logged in as a different user. Requires org_uuid, and every token must belong to that organization. You can also set this with the `DD_USE_PUP` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#use_pup | DatadogProvider#use_pup}

---

##### `validate`<sup>Optional</sup> <a name="validate" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.validate"></a>

```typescript
public readonly validate: string;
```

- *Type:* string

Enables credential validation during provider initialization.

Valid values are [`true`, `false`]. Default is true. When false, initial credential validation is skipped.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#validate | DatadogProvider#validate}

---

##### `workloadIdentityTokenTag`<sup>Optional</sup> <a name="workloadIdentityTokenTag" id="@cdktn/provider-datadog.provider.DatadogProviderConfig.property.workloadIdentityTokenTag"></a>

```typescript
public readonly workloadIdentityTokenTag: string;
```

- *Type:* string

Selects the HCP Terraform workload identity token tag for this provider configuration, for example DATADOG_ORG_A selects TFC_WORKLOAD_IDENTITY_TOKEN_DATADOG_ORG_A.

When set, that token must be present and have a valid Datadog audience; no other token or environment authentication is used as fallback. Explicit API/application keys, bearer_token, or cloud_provider_type take precedence. When unset or empty, automatically tries the DATADOG tag and then the untagged token. Tags may contain only letters, numbers, and underscores; TYPE is reserved.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#workload_identity_token_tag | DatadogProvider#workload_identity_token_tag}

---

### DatadogProviderDefaultTags <a name="DatadogProviderDefaultTags" id="@cdktn/provider-datadog.provider.DatadogProviderDefaultTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.provider.DatadogProviderDefaultTags.Initializer"></a>

```typescript
import { provider } from '@cdktn/provider-datadog'

const datadogProviderDefaultTags: provider.DatadogProviderDefaultTags = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.provider.DatadogProviderDefaultTags.property.tags">tags</a></code> | <code>{[ key: string ]: string}</code> | [Experimental - Action Connections, Logs Indexes, Logs Pipelines, Monitors, Security Monitoring Rules, and Service Level Objectives only] Resource tags to be applied by default across all resources. |

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.provider.DatadogProviderDefaultTags.property.tags"></a>

```typescript
public readonly tags: {[ key: string ]: string};
```

- *Type:* {[ key: string ]: string}

[Experimental - Action Connections, Logs Indexes, Logs Pipelines, Monitors, Security Monitoring Rules, and Service Level Objectives only] Resource tags to be applied by default across all resources.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs#tags | DatadogProvider#tags}

---



