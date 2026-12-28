# `securityAnalystSituationalKnowledge` Submodule <a name="`securityAnalystSituationalKnowledge` Submodule" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityAnalystSituationalKnowledge <a name="SecurityAnalystSituationalKnowledge" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge | datadog_security_analyst_situational_knowledge}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer"></a>

```java
import io.cdktn.providers.datadog.security_analyst_situational_knowledge.SecurityAnalystSituationalKnowledge;

SecurityAnalystSituationalKnowledge.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .content(java.lang.String)
    .status(java.lang.String)
//  .applicableDatasource(java.lang.String)
//  .expirationTime(java.lang.String)
//  .tags(java.util.List<java.lang.String>)
//  .title(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.content">content</a></code> | <code>java.lang.String</code> | The note Bits Security Analyst reads. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.status">status</a></code> | <code>java.lang.String</code> | The status of an entry. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.applicableDatasource">applicableDatasource</a></code> | <code>java.lang.String</code> | The data source the entry is about. `null` when none is set. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.expirationTime">expirationTime</a></code> | <code>java.lang.String</code> | When the entry expires. `null` when it never expires. Must have at most millisecond precision. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.tags">tags</a></code> | <code>java.util.List<java.lang.String></code> | The tags of the entry. Empty when the entry has none. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.title">title</a></code> | <code>java.lang.String</code> | The title of the entry. `null` when the entry has none. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `content`<sup>Required</sup> <a name="content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.content"></a>

- *Type:* java.lang.String

The note Bits Security Analyst reads.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#content | SecurityAnalystSituationalKnowledge#content}

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.status"></a>

- *Type:* java.lang.String

The status of an entry.

Bits Security Analyst reads `enabled` entries only. These operations only ever
return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them. An entry past its
`expiration_time` keeps its status, and Bits Security Analyst no longer reads it. Valid values are `disabled`, `enabled`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#status | SecurityAnalystSituationalKnowledge#status}

---

##### `applicableDatasource`<sup>Optional</sup> <a name="applicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.applicableDatasource"></a>

- *Type:* java.lang.String

The data source the entry is about. `null` when none is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#applicable_datasource | SecurityAnalystSituationalKnowledge#applicable_datasource}

---

##### `expirationTime`<sup>Optional</sup> <a name="expirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.expirationTime"></a>

- *Type:* java.lang.String

When the entry expires. `null` when it never expires. Must have at most millisecond precision.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#expiration_time | SecurityAnalystSituationalKnowledge#expiration_time}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.tags"></a>

- *Type:* java.util.List<java.lang.String>

The tags of the entry. Empty when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#tags | SecurityAnalystSituationalKnowledge#tags}

---

##### `title`<sup>Optional</sup> <a name="title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.title"></a>

- *Type:* java.lang.String

The title of the entry. `null` when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#title | SecurityAnalystSituationalKnowledge#title}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetApplicableDatasource">resetApplicableDatasource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetExpirationTime">resetExpirationTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTags">resetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTitle">resetTitle</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetApplicableDatasource` <a name="resetApplicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetApplicableDatasource"></a>

```java
public void resetApplicableDatasource()
```

##### `resetExpirationTime` <a name="resetExpirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetExpirationTime"></a>

```java
public void resetExpirationTime()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTags"></a>

```java
public void resetTags()
```

##### `resetTitle` <a name="resetTitle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTitle"></a>

```java
public void resetTitle()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct"></a>

```java
import io.cdktn.providers.datadog.security_analyst_situational_knowledge.SecurityAnalystSituationalKnowledge;

SecurityAnalystSituationalKnowledge.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.security_analyst_situational_knowledge.SecurityAnalystSituationalKnowledge;

SecurityAnalystSituationalKnowledge.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.security_analyst_situational_knowledge.SecurityAnalystSituationalKnowledge;

SecurityAnalystSituationalKnowledge.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.security_analyst_situational_knowledge.SecurityAnalystSituationalKnowledge;

SecurityAnalystSituationalKnowledge.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),SecurityAnalystSituationalKnowledge.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the SecurityAnalystSituationalKnowledge to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing SecurityAnalystSituationalKnowledge that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the SecurityAnalystSituationalKnowledge to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.authorUuid">authorUuid</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.version">version</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasourceInput">applicableDatasourceInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.contentInput">contentInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTimeInput">expirationTimeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.statusInput">statusInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tagsInput">tagsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.titleInput">titleInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasource">applicableDatasource</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.content">content</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTime">expirationTime</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.status">status</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tags">tags</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.title">title</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authorUuid`<sup>Required</sup> <a name="authorUuid" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.authorUuid"></a>

```java
public java.lang.String getAuthorUuid();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.version"></a>

```java
public java.lang.Number getVersion();
```

- *Type:* java.lang.Number

---

##### `applicableDatasourceInput`<sup>Optional</sup> <a name="applicableDatasourceInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasourceInput"></a>

```java
public java.lang.String getApplicableDatasourceInput();
```

- *Type:* java.lang.String

---

##### `contentInput`<sup>Optional</sup> <a name="contentInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.contentInput"></a>

```java
public java.lang.String getContentInput();
```

- *Type:* java.lang.String

---

##### `expirationTimeInput`<sup>Optional</sup> <a name="expirationTimeInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTimeInput"></a>

```java
public java.lang.String getExpirationTimeInput();
```

- *Type:* java.lang.String

---

##### `statusInput`<sup>Optional</sup> <a name="statusInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.statusInput"></a>

```java
public java.lang.String getStatusInput();
```

- *Type:* java.lang.String

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tagsInput"></a>

```java
public java.util.List<java.lang.String> getTagsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `titleInput`<sup>Optional</sup> <a name="titleInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.titleInput"></a>

```java
public java.lang.String getTitleInput();
```

- *Type:* java.lang.String

---

##### `applicableDatasource`<sup>Required</sup> <a name="applicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasource"></a>

```java
public java.lang.String getApplicableDatasource();
```

- *Type:* java.lang.String

---

##### `content`<sup>Required</sup> <a name="content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.content"></a>

```java
public java.lang.String getContent();
```

- *Type:* java.lang.String

---

##### `expirationTime`<sup>Required</sup> <a name="expirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTime"></a>

```java
public java.lang.String getExpirationTime();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tags"></a>

```java
public java.util.List<java.lang.String> getTags();
```

- *Type:* java.util.List<java.lang.String>

---

##### `title`<sup>Required</sup> <a name="title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.title"></a>

```java
public java.lang.String getTitle();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityAnalystSituationalKnowledgeConfig <a name="SecurityAnalystSituationalKnowledgeConfig" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.security_analyst_situational_knowledge.SecurityAnalystSituationalKnowledgeConfig;

SecurityAnalystSituationalKnowledgeConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .content(java.lang.String)
    .status(java.lang.String)
//  .applicableDatasource(java.lang.String)
//  .expirationTime(java.lang.String)
//  .tags(java.util.List<java.lang.String>)
//  .title(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.content">content</a></code> | <code>java.lang.String</code> | The note Bits Security Analyst reads. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.status">status</a></code> | <code>java.lang.String</code> | The status of an entry. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.applicableDatasource">applicableDatasource</a></code> | <code>java.lang.String</code> | The data source the entry is about. `null` when none is set. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.expirationTime">expirationTime</a></code> | <code>java.lang.String</code> | When the entry expires. `null` when it never expires. Must have at most millisecond precision. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.tags">tags</a></code> | <code>java.util.List<java.lang.String></code> | The tags of the entry. Empty when the entry has none. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.title">title</a></code> | <code>java.lang.String</code> | The title of the entry. `null` when the entry has none. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `content`<sup>Required</sup> <a name="content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.content"></a>

```java
public java.lang.String getContent();
```

- *Type:* java.lang.String

The note Bits Security Analyst reads.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#content | SecurityAnalystSituationalKnowledge#content}

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.status"></a>

```java
public java.lang.String getStatus();
```

- *Type:* java.lang.String

The status of an entry.

Bits Security Analyst reads `enabled` entries only. These operations only ever
return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them. An entry past its
`expiration_time` keeps its status, and Bits Security Analyst no longer reads it. Valid values are `disabled`, `enabled`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#status | SecurityAnalystSituationalKnowledge#status}

---

##### `applicableDatasource`<sup>Optional</sup> <a name="applicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.applicableDatasource"></a>

```java
public java.lang.String getApplicableDatasource();
```

- *Type:* java.lang.String

The data source the entry is about. `null` when none is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#applicable_datasource | SecurityAnalystSituationalKnowledge#applicable_datasource}

---

##### `expirationTime`<sup>Optional</sup> <a name="expirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.expirationTime"></a>

```java
public java.lang.String getExpirationTime();
```

- *Type:* java.lang.String

When the entry expires. `null` when it never expires. Must have at most millisecond precision.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#expiration_time | SecurityAnalystSituationalKnowledge#expiration_time}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.tags"></a>

```java
public java.util.List<java.lang.String> getTags();
```

- *Type:* java.util.List<java.lang.String>

The tags of the entry. Empty when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#tags | SecurityAnalystSituationalKnowledge#tags}

---

##### `title`<sup>Optional</sup> <a name="title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.title"></a>

```java
public java.lang.String getTitle();
```

- *Type:* java.lang.String

The title of the entry. `null` when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#title | SecurityAnalystSituationalKnowledge#title}

---



