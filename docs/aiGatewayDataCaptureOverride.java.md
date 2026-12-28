# `aiGatewayDataCaptureOverride` Submodule <a name="`aiGatewayDataCaptureOverride` Submodule" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayDataCaptureOverride <a name="AiGatewayDataCaptureOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override | datadog_ai_gateway_data_capture_override}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_data_capture_override.AiGatewayDataCaptureOverride;

AiGatewayDataCaptureOverride.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .mode(java.lang.String)
    .name(java.lang.String)
//  .confirmFullCapture(java.lang.Boolean|IResolvable)
//  .metadataCapture(java.util.List<java.lang.String>)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .teamId(java.lang.String)
//  .userId(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.mode">mode</a></code> | <code>java.lang.String</code> | Data capture mode for matching requests. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Display name of the override. Names need not be unique. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.confirmFullCapture">confirmFullCapture</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.metadataCapture">metadataCapture</a></code> | <code>java.util.List<java.lang.String></code> | Items that Metadata-only capture adds to matching spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Request tags the override matches, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.teamId">teamId</a></code> | <code>java.lang.String</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.userId">userId</a></code> | <code>java.lang.String</code> | UUID of a Datadog user. When set, the override matches requests from this user. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.mode"></a>

- *Type:* java.lang.String

Data capture mode for matching requests.

`metadata_only` records request metadata without prompt or completion content; `full_capture` also records content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#mode | AiGatewayDataCaptureOverride#mode}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Display name of the override. Names need not be unique. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#name | AiGatewayDataCaptureOverride#name}

---

##### `confirmFullCapture`<sup>Optional</sup> <a name="confirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.confirmFullCapture"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one.

The API rejects such a change without it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#confirm_full_capture | AiGatewayDataCaptureOverride#confirm_full_capture}

---

##### `metadataCapture`<sup>Optional</sup> <a name="metadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.metadataCapture"></a>

- *Type:* java.util.List<java.lang.String>

Items that Metadata-only capture adds to matching spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, use an empty set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#metadata_capture | AiGatewayDataCaptureOverride#metadata_capture}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.tags"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Request tags the override matches, such as `provider`, `model`, or `ml_app`.

A request matches when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#tags | AiGatewayDataCaptureOverride#tags}

---

##### `teamId`<sup>Optional</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.teamId"></a>

- *Type:* java.lang.String

UUID of a Datadog Team.

When set, the override matches requests that select this team with the `x-ai-gateway-team` header. At least one of `team_id`, `user_id`, and `tags` is required.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#team_id | AiGatewayDataCaptureOverride#team_id}

---

##### `userId`<sup>Optional</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.userId"></a>

- *Type:* java.lang.String

UUID of a Datadog user. When set, the override matches requests from this user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#user_id | AiGatewayDataCaptureOverride#user_id}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture">resetConfirmFullCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture">resetMetadataCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId">resetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId">resetUserId</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetConfirmFullCapture` <a name="resetConfirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture"></a>

```java
public void resetConfirmFullCapture()
```

##### `resetMetadataCapture` <a name="resetMetadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture"></a>

```java
public void resetMetadataCapture()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags"></a>

```java
public void resetTags()
```

##### `resetTeamId` <a name="resetTeamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId"></a>

```java
public void resetTeamId()
```

##### `resetUserId` <a name="resetUserId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId"></a>

```java
public void resetUserId()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_data_capture_override.AiGatewayDataCaptureOverride;

AiGatewayDataCaptureOverride.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_data_capture_override.AiGatewayDataCaptureOverride;

AiGatewayDataCaptureOverride.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_data_capture_override.AiGatewayDataCaptureOverride;

AiGatewayDataCaptureOverride.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_data_capture_override.AiGatewayDataCaptureOverride;

AiGatewayDataCaptureOverride.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),AiGatewayDataCaptureOverride.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the AiGatewayDataCaptureOverride to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing AiGatewayDataCaptureOverride that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayDataCaptureOverride to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision">revision</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput">confirmFullCaptureInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput">metadataCaptureInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput">modeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput">tagsInput</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput">teamIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput">userIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture">confirmFullCapture</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture">metadataCapture</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode">mode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId">teamId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId">userId</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `revision`<sup>Required</sup> <a name="revision" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision"></a>

```java
public java.lang.Number getRevision();
```

- *Type:* java.lang.Number

---

##### `confirmFullCaptureInput`<sup>Optional</sup> <a name="confirmFullCaptureInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput"></a>

```java
public java.lang.Boolean|IResolvable getConfirmFullCaptureInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `metadataCaptureInput`<sup>Optional</sup> <a name="metadataCaptureInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput"></a>

```java
public java.util.List<java.lang.String> getMetadataCaptureInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `modeInput`<sup>Optional</sup> <a name="modeInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput"></a>

```java
public java.lang.String getModeInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTagsInput();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `teamIdInput`<sup>Optional</sup> <a name="teamIdInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput"></a>

```java
public java.lang.String getTeamIdInput();
```

- *Type:* java.lang.String

---

##### `userIdInput`<sup>Optional</sup> <a name="userIdInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput"></a>

```java
public java.lang.String getUserIdInput();
```

- *Type:* java.lang.String

---

##### `confirmFullCapture`<sup>Required</sup> <a name="confirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture"></a>

```java
public java.lang.Boolean|IResolvable getConfirmFullCapture();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `metadataCapture`<sup>Required</sup> <a name="metadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture"></a>

```java
public java.util.List<java.lang.String> getMetadataCapture();
```

- *Type:* java.util.List<java.lang.String>

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `teamId`<sup>Required</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId"></a>

```java
public java.lang.String getTeamId();
```

- *Type:* java.lang.String

---

##### `userId`<sup>Required</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId"></a>

```java
public java.lang.String getUserId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayDataCaptureOverrideConfig <a name="AiGatewayDataCaptureOverrideConfig" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_data_capture_override.AiGatewayDataCaptureOverrideConfig;

AiGatewayDataCaptureOverrideConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .mode(java.lang.String)
    .name(java.lang.String)
//  .confirmFullCapture(java.lang.Boolean|IResolvable)
//  .metadataCapture(java.util.List<java.lang.String>)
//  .tags(java.util.Map<java.lang.String, java.lang.String>)
//  .teamId(java.lang.String)
//  .userId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode">mode</a></code> | <code>java.lang.String</code> | Data capture mode for matching requests. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name">name</a></code> | <code>java.lang.String</code> | Display name of the override. Names need not be unique. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture">confirmFullCapture</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture">metadataCapture</a></code> | <code>java.util.List<java.lang.String></code> | Items that Metadata-only capture adds to matching spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags">tags</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Request tags the override matches, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId">teamId</a></code> | <code>java.lang.String</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId">userId</a></code> | <code>java.lang.String</code> | UUID of a Datadog user. When set, the override matches requests from this user. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

Data capture mode for matching requests.

`metadata_only` records request metadata without prompt or completion content; `full_capture` also records content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#mode | AiGatewayDataCaptureOverride#mode}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Display name of the override. Names need not be unique. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#name | AiGatewayDataCaptureOverride#name}

---

##### `confirmFullCapture`<sup>Optional</sup> <a name="confirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture"></a>

```java
public java.lang.Boolean|IResolvable getConfirmFullCapture();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one.

The API rejects such a change without it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#confirm_full_capture | AiGatewayDataCaptureOverride#confirm_full_capture}

---

##### `metadataCapture`<sup>Optional</sup> <a name="metadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture"></a>

```java
public java.util.List<java.lang.String> getMetadataCapture();
```

- *Type:* java.util.List<java.lang.String>

Items that Metadata-only capture adds to matching spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, use an empty set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#metadata_capture | AiGatewayDataCaptureOverride#metadata_capture}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getTags();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Request tags the override matches, such as `provider`, `model`, or `ml_app`.

A request matches when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#tags | AiGatewayDataCaptureOverride#tags}

---

##### `teamId`<sup>Optional</sup> <a name="teamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId"></a>

```java
public java.lang.String getTeamId();
```

- *Type:* java.lang.String

UUID of a Datadog Team.

When set, the override matches requests that select this team with the `x-ai-gateway-team` header. At least one of `team_id`, `user_id`, and `tags` is required.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#team_id | AiGatewayDataCaptureOverride#team_id}

---

##### `userId`<sup>Optional</sup> <a name="userId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId"></a>

```java
public java.lang.String getUserId();
```

- *Type:* java.lang.String

UUID of a Datadog user. When set, the override matches requests from this user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#user_id | AiGatewayDataCaptureOverride#user_id}

---



