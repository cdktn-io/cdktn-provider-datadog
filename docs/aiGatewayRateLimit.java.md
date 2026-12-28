# `aiGatewayRateLimit` Submodule <a name="`aiGatewayRateLimit` Submodule" id="@cdktn/provider-datadog.aiGatewayRateLimit"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayRateLimit <a name="AiGatewayRateLimit" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit | datadog_ai_gateway_rate_limit}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_rate_limit.AiGatewayRateLimit;

AiGatewayRateLimit.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .enabled(java.lang.Boolean|IResolvable)
//  .inputTokensPerMinute(java.lang.Number)
//  .mode(java.lang.String)
//  .outputTokensPerMinute(java.lang.Number)
//  .requestsPerMinute(java.lang.Number)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .teamId(java.lang.String)
//  .userId(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Name of the rate limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the rate limit is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.inputTokensPerMinute">inputTokensPerMinute</a></code> | <code>java.lang.Number</code> | Maximum input tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.mode">mode</a></code> | <code>java.lang.String</code> | Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`). |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.outputTokensPerMinute">outputTokensPerMinute</a></code> | <code>java.lang.Number</code> | Maximum output tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.requestsPerMinute">requestsPerMinute</a></code> | <code>java.lang.Number</code> | Maximum requests per rolling minute. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.teamId">teamId</a></code> | <code>java.lang.String</code> | UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.userId">userId</a></code> | <code>java.lang.String</code> | UUID of a Datadog user. When set, only requests attributed to this user count toward the limit. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Name of the rate limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#name | AiGatewayRateLimit#name}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.enabled"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the rate limit is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#enabled | AiGatewayRateLimit#enabled}

---

##### `inputTokensPerMinute`<sup>Optional</sup> <a name="inputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.inputTokensPerMinute"></a>

- *Type:* java.lang.Number

Maximum input tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#input_tokens_per_minute | AiGatewayRateLimit#input_tokens_per_minute}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.mode"></a>

- *Type:* java.lang.String

Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`).

Defaults to the server's default when unset. Valid values are `ALERT`, `ENFORCE`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#mode | AiGatewayRateLimit#mode}

---

##### `outputTokensPerMinute`<sup>Optional</sup> <a name="outputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.outputTokensPerMinute"></a>

- *Type:* java.lang.Number

Maximum output tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#output_tokens_per_minute | AiGatewayRateLimit#output_tokens_per_minute}

---

##### `requestsPerMinute`<sup>Optional</sup> <a name="requestsPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.requestsPerMinute"></a>

- *Type:* java.lang.Number

Maximum requests per rolling minute.

At least one of `requests_per_minute`, `input_tokens_per_minute`, and `output_tokens_per_minute` is required. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#requests_per_minute | AiGatewayRateLimit#requests_per_minute}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.tags"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the limit when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#tags | AiGatewayRateLimit#tags}

---

##### `teamId`<sup>Optional</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.teamId"></a>

- *Type:* java.lang.String

UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#team_id | AiGatewayRateLimit#team_id}

---

##### `userId`<sup>Optional</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.Initializer.parameter.userId"></a>

- *Type:* java.lang.String

UUID of a Datadog user. When set, only requests attributed to this user count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#user_id | AiGatewayRateLimit#user_id}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetEnabled">resetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetInputTokensPerMinute">resetInputTokensPerMinute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetMode">resetMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOutputTokensPerMinute">resetOutputTokensPerMinute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetRequestsPerMinute">resetRequestsPerMinute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTeamId">resetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetUserId">resetUserId</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetEnabled"></a>

```java
public void resetEnabled()
```

##### `resetInputTokensPerMinute` <a name="resetInputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetInputTokensPerMinute"></a>

```java
public void resetInputTokensPerMinute()
```

##### `resetMode` <a name="resetMode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetMode"></a>

```java
public void resetMode()
```

##### `resetOutputTokensPerMinute` <a name="resetOutputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetOutputTokensPerMinute"></a>

```java
public void resetOutputTokensPerMinute()
```

##### `resetRequestsPerMinute` <a name="resetRequestsPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetRequestsPerMinute"></a>

```java
public void resetRequestsPerMinute()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTags"></a>

```java
public void resetTags()
```

##### `resetTeamId` <a name="resetTeamId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetTeamId"></a>

```java
public void resetTeamId()
```

##### `resetUserId` <a name="resetUserId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.resetUserId"></a>

```java
public void resetUserId()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayRateLimit resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_rate_limit.AiGatewayRateLimit;

AiGatewayRateLimit.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_rate_limit.AiGatewayRateLimit;

AiGatewayRateLimit.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_rate_limit.AiGatewayRateLimit;

AiGatewayRateLimit.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_rate_limit.AiGatewayRateLimit;

AiGatewayRateLimit.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),AiGatewayRateLimit.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a AiGatewayRateLimit resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the AiGatewayRateLimit to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing AiGatewayRateLimit that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayRateLimit to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinuteInput">inputTokensPerMinuteInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.modeInput">modeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinuteInput">outputTokensPerMinuteInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinuteInput">requestsPerMinuteInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tagsInput">tagsInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamIdInput">teamIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userIdInput">userIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinute">inputTokensPerMinute</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.mode">mode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinute">outputTokensPerMinute</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinute">requestsPerMinute</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamId">teamId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userId">userId</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `inputTokensPerMinuteInput`<sup>Optional</sup> <a name="inputTokensPerMinuteInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinuteInput"></a>

```java
public java.lang.Number getInputTokensPerMinuteInput();
```

- *Type:* java.lang.Number

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.modeInput"></a>

```java
public java.lang.String getModeInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `outputTokensPerMinuteInput`<sup>Optional</sup> <a name="outputTokensPerMinuteInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinuteInput"></a>

```java
public java.lang.Number getOutputTokensPerMinuteInput();
```

- *Type:* java.lang.Number

---

##### `requestsPerMinuteInput`<sup>Optional</sup> <a name="requestsPerMinuteInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinuteInput"></a>

```java
public java.lang.Number getRequestsPerMinuteInput();
```

- *Type:* java.lang.Number

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tagsInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `teamIdInput`<sup>Optional</sup> <a name="teamIdInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamIdInput"></a>

```java
public java.lang.String getTeamIdInput();
```

- *Type:* java.lang.String

---

##### `userIdInput`<sup>Optional</sup> <a name="userIdInput" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userIdInput"></a>

```java
public java.lang.String getUserIdInput();
```

- *Type:* java.lang.String

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `inputTokensPerMinute`<sup>Required</sup> <a name="inputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.inputTokensPerMinute"></a>

```java
public java.lang.Number getInputTokensPerMinute();
```

- *Type:* java.lang.Number

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `outputTokensPerMinute`<sup>Required</sup> <a name="outputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.outputTokensPerMinute"></a>

```java
public java.lang.Number getOutputTokensPerMinute();
```

- *Type:* java.lang.Number

---

##### `requestsPerMinute`<sup>Required</sup> <a name="requestsPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.requestsPerMinute"></a>

```java
public java.lang.Number getRequestsPerMinute();
```

- *Type:* java.lang.Number

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `teamId`<sup>Required</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.teamId"></a>

```java
public java.lang.String getTeamId();
```

- *Type:* java.lang.String

---

##### `userId`<sup>Required</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.userId"></a>

```java
public java.lang.String getUserId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimit.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayRateLimitConfig <a name="AiGatewayRateLimitConfig" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_rate_limit.AiGatewayRateLimitConfig;

AiGatewayRateLimitConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .enabled(java.lang.Boolean|IResolvable)
//  .inputTokensPerMinute(java.lang.Number)
//  .mode(java.lang.String)
//  .outputTokensPerMinute(java.lang.Number)
//  .requestsPerMinute(java.lang.Number)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .teamId(java.lang.String)
//  .userId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.name">name</a></code> | <code>java.lang.String</code> | Name of the rate limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the rate limit is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.inputTokensPerMinute">inputTokensPerMinute</a></code> | <code>java.lang.Number</code> | Maximum input tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.mode">mode</a></code> | <code>java.lang.String</code> | Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`). |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.outputTokensPerMinute">outputTokensPerMinute</a></code> | <code>java.lang.Number</code> | Maximum output tokens per rolling minute. Value must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.requestsPerMinute">requestsPerMinute</a></code> | <code>java.lang.Number</code> | Maximum requests per rolling minute. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.teamId">teamId</a></code> | <code>java.lang.String</code> | UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.userId">userId</a></code> | <code>java.lang.String</code> | UUID of a Datadog user. When set, only requests attributed to this user count toward the limit. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the rate limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#name | AiGatewayRateLimit#name}

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the rate limit is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#enabled | AiGatewayRateLimit#enabled}

---

##### `inputTokensPerMinute`<sup>Optional</sup> <a name="inputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.inputTokensPerMinute"></a>

```java
public java.lang.Number getInputTokensPerMinute();
```

- *Type:* java.lang.Number

Maximum input tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#input_tokens_per_minute | AiGatewayRateLimit#input_tokens_per_minute}

---

##### `mode`<sup>Optional</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

Whether the rate limit rejects requests over the limit (`ENFORCE`) or only alerts (`ALERT`).

Defaults to the server's default when unset. Valid values are `ALERT`, `ENFORCE`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#mode | AiGatewayRateLimit#mode}

---

##### `outputTokensPerMinute`<sup>Optional</sup> <a name="outputTokensPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.outputTokensPerMinute"></a>

```java
public java.lang.Number getOutputTokensPerMinute();
```

- *Type:* java.lang.Number

Maximum output tokens per rolling minute. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#output_tokens_per_minute | AiGatewayRateLimit#output_tokens_per_minute}

---

##### `requestsPerMinute`<sup>Optional</sup> <a name="requestsPerMinute" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.requestsPerMinute"></a>

```java
public java.lang.Number getRequestsPerMinute();
```

- *Type:* java.lang.Number

Maximum requests per rolling minute.

At least one of `requests_per_minute`, `input_tokens_per_minute`, and `output_tokens_per_minute` is required. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#requests_per_minute | AiGatewayRateLimit#requests_per_minute}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the limit when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#tags | AiGatewayRateLimit#tags}

---

##### `teamId`<sup>Optional</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.teamId"></a>

```java
public java.lang.String getTeamId();
```

- *Type:* java.lang.String

UUID of a Datadog Team. When set, only requests attributed to this team count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#team_id | AiGatewayRateLimit#team_id}

---

##### `userId`<sup>Optional</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayRateLimit.AiGatewayRateLimitConfig.property.userId"></a>

```java
public java.lang.String getUserId();
```

- *Type:* java.lang.String

UUID of a Datadog user. When set, only requests attributed to this user count toward the limit.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_rate_limit#user_id | AiGatewayRateLimit#user_id}

---



