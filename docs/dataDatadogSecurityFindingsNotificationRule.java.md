# `dataDatadogSecurityFindingsNotificationRule` Submodule <a name="`dataDatadogSecurityFindingsNotificationRule` Submodule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataDatadogSecurityFindingsNotificationRule <a name="DataDatadogSecurityFindingsNotificationRule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule | datadog_security_findings_notification_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRule;

DataDatadogSecurityFindingsNotificationRule.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .id(java.lang.String)
//  .name(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The ID of the security findings notification rule. Exactly one of `id` and `name` must be set. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The name of the notification rule. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The ID of the security findings notification rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#id | DataDatadogSecurityFindingsNotificationRule#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The name of the notification rule.

Rule names are unique, so a lookup by name returns exactly one rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#name | DataDatadogSecurityFindingsNotificationRule#name}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetId">resetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetName">resetName</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `resetId` <a name="resetId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetId"></a>

```java
public void resetId()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.resetName"></a>

```java
public void resetName()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataDatadogSecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRule;

DataDatadogSecurityFindingsNotificationRule.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRule;

DataDatadogSecurityFindingsNotificationRule.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRule;

DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.isTerraformDataSource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRule;

DataDatadogSecurityFindingsNotificationRule.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),DataDatadogSecurityFindingsNotificationRule.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a DataDatadogSecurityFindingsNotificationRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the DataDatadogSecurityFindingsNotificationRule to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing DataDatadogSecurityFindingsNotificationRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the DataDatadogSecurityFindingsNotificationRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.aggregation">aggregation</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference">DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdAt">createdAt</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdBy">createdBy</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.enabled">enabled</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedAt">modifiedAt</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedBy">modifiedBy</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.routing">routing</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference">DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.rule">rule</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference">DataDatadogSecurityFindingsNotificationRuleRuleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.idInput">idInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `aggregation`<sup>Required</sup> <a name="aggregation" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.aggregation"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference getAggregation();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference">DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference</a>

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdAt"></a>

```java
public java.lang.Number getCreatedAt();
```

- *Type:* java.lang.Number

---

##### `createdBy`<sup>Required</sup> <a name="createdBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.createdBy"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference getCreatedBy();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.enabled"></a>

```java
public IResolvable getEnabled();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `modifiedAt`<sup>Required</sup> <a name="modifiedAt" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedAt"></a>

```java
public java.lang.Number getModifiedAt();
```

- *Type:* java.lang.Number

---

##### `modifiedBy`<sup>Required</sup> <a name="modifiedBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.modifiedBy"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference getModifiedBy();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference">DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference</a>

---

##### `routing`<sup>Required</sup> <a name="routing" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.routing"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference getRouting();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference">DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference</a>

---

##### `rule`<sup>Required</sup> <a name="rule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.rule"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleRuleOutputReference getRule();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference">DataDatadogSecurityFindingsNotificationRuleRuleOutputReference</a>

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.idInput"></a>

```java
public java.lang.String getIdInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRule.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### DataDatadogSecurityFindingsNotificationRuleAggregation <a name="DataDatadogSecurityFindingsNotificationRuleAggregation" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleAggregation;

DataDatadogSecurityFindingsNotificationRuleAggregation.builder()
    .build();
```


### DataDatadogSecurityFindingsNotificationRuleConfig <a name="DataDatadogSecurityFindingsNotificationRuleConfig" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleConfig;

DataDatadogSecurityFindingsNotificationRuleConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
//  .id(java.lang.String)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.id">id</a></code> | <code>java.lang.String</code> | The ID of the security findings notification rule. Exactly one of `id` and `name` must be set. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.name">name</a></code> | <code>java.lang.String</code> | The name of the notification rule. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

The ID of the security findings notification rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#id | DataDatadogSecurityFindingsNotificationRule#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The name of the notification rule.

Rule names are unique, so a lookup by name returns exactly one rule. Exactly one of `id` and `name` must be set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/data-sources/security_findings_notification_rule#name | DataDatadogSecurityFindingsNotificationRule#name}

---

### DataDatadogSecurityFindingsNotificationRuleCreatedBy <a name="DataDatadogSecurityFindingsNotificationRuleCreatedBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleCreatedBy;

DataDatadogSecurityFindingsNotificationRuleCreatedBy.builder()
    .build();
```


### DataDatadogSecurityFindingsNotificationRuleModifiedBy <a name="DataDatadogSecurityFindingsNotificationRuleModifiedBy" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleModifiedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleModifiedBy.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleModifiedBy;

DataDatadogSecurityFindingsNotificationRuleModifiedBy.builder()
    .build();
```


### DataDatadogSecurityFindingsNotificationRuleRouting <a name="DataDatadogSecurityFindingsNotificationRuleRouting" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleRouting;

DataDatadogSecurityFindingsNotificationRuleRouting.builder()
    .build();
```


### DataDatadogSecurityFindingsNotificationRuleRule <a name="DataDatadogSecurityFindingsNotificationRuleRule" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleRule;

DataDatadogSecurityFindingsNotificationRuleRule.builder()
    .build();
```


## Classes <a name="Classes" id="Classes"></a>

### DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference;

new DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.window">window</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation">DataDatadogSecurityFindingsNotificationRuleAggregation</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `window`<sup>Required</sup> <a name="window" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.window"></a>

```java
public java.lang.Number getWindow();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregationOutputReference.property.internalValue"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleAggregation getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleAggregation">DataDatadogSecurityFindingsNotificationRuleAggregation</a>

---


### DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference;

new DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy">DataDatadogSecurityFindingsNotificationRuleCreatedBy</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedByOutputReference.property.internalValue"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleCreatedBy getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleCreatedBy">DataDatadogSecurityFindingsNotificationRuleCreatedBy</a>

---


### DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference;

new DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fallback">fallback</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.mode">mode</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.targets">targets</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting">DataDatadogSecurityFindingsNotificationRuleRouting</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `fallback`<sup>Required</sup> <a name="fallback" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.fallback"></a>

```java
public java.lang.String getFallback();
```

- *Type:* java.lang.String

---

##### `mode`<sup>Required</sup> <a name="mode" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.mode"></a>

```java
public java.lang.String getMode();
```

- *Type:* java.lang.String

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.targets"></a>

```java
public java.util.List<java.lang.String> getTargets();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRoutingOutputReference.property.internalValue"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleRouting getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRouting">DataDatadogSecurityFindingsNotificationRuleRouting</a>

---


### DataDatadogSecurityFindingsNotificationRuleRuleOutputReference <a name="DataDatadogSecurityFindingsNotificationRuleRuleOutputReference" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.data_datadog_security_findings_notification_rule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference;

new DataDatadogSecurityFindingsNotificationRuleRuleOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes">findingTypes</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.query">query</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule">DataDatadogSecurityFindingsNotificationRuleRule</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `findingTypes`<sup>Required</sup> <a name="findingTypes" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.findingTypes"></a>

```java
public java.util.List<java.lang.String> getFindingTypes();
```

- *Type:* java.util.List<java.lang.String>

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.query"></a>

```java
public java.lang.String getQuery();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRuleOutputReference.property.internalValue"></a>

```java
public DataDatadogSecurityFindingsNotificationRuleRule getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.dataDatadogSecurityFindingsNotificationRule.DataDatadogSecurityFindingsNotificationRuleRule">DataDatadogSecurityFindingsNotificationRuleRule</a>

---



