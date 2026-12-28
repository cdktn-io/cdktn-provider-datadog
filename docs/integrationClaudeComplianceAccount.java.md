# `integrationClaudeComplianceAccount` Submodule <a name="`integrationClaudeComplianceAccount` Submodule" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationClaudeComplianceAccount <a name="IntegrationClaudeComplianceAccount" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account | datadog_integration_claude_compliance_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccount;

IntegrationClaudeComplianceAccount.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationClaudeComplianceAccountAuthentication)
    .name(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | Authentication configured on the Claude Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the Claude Compliance integration account. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

Authentication configured on the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#authentication | IntegrationClaudeComplianceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#name | IntegrationClaudeComplianceAccount#name}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication">putAuthentication</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication"></a>

```java
public void putAuthentication(IntegrationClaudeComplianceAccountAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationClaudeComplianceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccount;

IntegrationClaudeComplianceAccount.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccount;

IntegrationClaudeComplianceAccount.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccount;

IntegrationClaudeComplianceAccount.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccount;

IntegrationClaudeComplianceAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),IntegrationClaudeComplianceAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a IntegrationClaudeComplianceAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the IntegrationClaudeComplianceAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing IntegrationClaudeComplianceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationClaudeComplianceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference">IntegrationClaudeComplianceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference">IntegrationClaudeComplianceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authentication"></a>

```java
public IntegrationClaudeComplianceAccountAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference">IntegrationClaudeComplianceAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dataflows"></a>

```java
public IntegrationClaudeComplianceAccountDataflowsOutputReference getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference">IntegrationClaudeComplianceAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authenticationInput"></a>

```java
public IResolvable|IntegrationClaudeComplianceAccountAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationClaudeComplianceAccountAuthentication <a name="IntegrationClaudeComplianceAccountAuthentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountAuthentication;

IntegrationClaudeComplianceAccountAuthentication.builder()
//  .claudeComplianceIntegrationAccountBearerTokenAuth(IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.property.claudeComplianceIntegrationAccountBearerTokenAuth">claudeComplianceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `claudeComplianceIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="claudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.property.claudeComplianceIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth getClaudeComplianceIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#claude_compliance_integration_account_bearer_token_auth | IntegrationClaudeComplianceAccount#claude_compliance_integration_account_bearer_token_auth}

---

### IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth <a name="IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth;

IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.builder()
//  .authType(java.lang.String)
//  .token(java.lang.String)
//  .tokenWo(java.lang.String)
//  .tokenWoVersion(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>java.lang.String</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>java.lang.String</code> | Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`). |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`). |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#auth_type | IntegrationClaudeComplianceAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`).

Generate an Admin API key in the Anthropic Console under **Organization settings > API keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token | IntegrationClaudeComplianceAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`).

Generate an Admin API key in the Anthropic Console under **Organization settings > API keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token_wo | IntegrationClaudeComplianceAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token_wo_version | IntegrationClaudeComplianceAccount#token_wo_version}

---

### IntegrationClaudeComplianceAccountConfig <a name="IntegrationClaudeComplianceAccountConfig" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountConfig;

IntegrationClaudeComplianceAccountConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationClaudeComplianceAccountAuthentication)
    .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | Authentication configured on the Claude Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the Claude Compliance integration account. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.authentication"></a>

```java
public IntegrationClaudeComplianceAccountAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

Authentication configured on the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#authentication | IntegrationClaudeComplianceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#name | IntegrationClaudeComplianceAccount#name}

---

### IntegrationClaudeComplianceAccountDataflows <a name="IntegrationClaudeComplianceAccountDataflows" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountDataflows;

IntegrationClaudeComplianceAccountDataflows.builder()
    .build();
```


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs;

IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs.builder()
    .build();
```


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus;

IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus.builder()
    .build();
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference;

new IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```java
public void resetAuthType()
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```java
public void resetToken()
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```java
public void resetTokenWo()
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```java
public void resetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```java
public java.lang.String getAuthTypeInput();
```

- *Type:* java.lang.String

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```java
public java.lang.String getTokenInput();
```

- *Type:* java.lang.String

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```java
public java.lang.String getTokenWoInput();
```

- *Type:* java.lang.String

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```java
public java.lang.String getTokenWoVersionInput();
```

- *Type:* java.lang.String

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationClaudeComplianceAccountAuthenticationOutputReference <a name="IntegrationClaudeComplianceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountAuthenticationOutputReference;

new IntegrationClaudeComplianceAccountAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth">putClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resetClaudeComplianceIntegrationAccountBearerTokenAuth">resetClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putClaudeComplianceIntegrationAccountBearerTokenAuth` <a name="putClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

```java
public void putClaudeComplianceIntegrationAccountBearerTokenAuth(IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `resetClaudeComplianceIntegrationAccountBearerTokenAuth` <a name="resetClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resetClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

```java
public void resetClaudeComplianceIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuth">claudeComplianceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuthInput">claudeComplianceIntegrationAccountBearerTokenAuthInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `claudeComplianceIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="claudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference getClaudeComplianceIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `claudeComplianceIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="claudeComplianceIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuthInput"></a>

```java
public IResolvable|IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth getClaudeComplianceIntegrationAccountBearerTokenAuthInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationClaudeComplianceAccountAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

---


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference;

new IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.enabled">enabled</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.enabled"></a>

```java
public IResolvable getEnabled();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.status"></a>

```java
public IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.internalValue"></a>

```java
public IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs</a>

---


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference;

new IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.internalValue"></a>

```java
public IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus</a>

---


### IntegrationClaudeComplianceAccountDataflowsOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_claude_compliance_account.IntegrationClaudeComplianceAccountDataflowsOutputReference;

new IntegrationClaudeComplianceAccountDataflowsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.anthropicComplianceLogs">anthropicComplianceLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows">IntegrationClaudeComplianceAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `anthropicComplianceLogs`<sup>Required</sup> <a name="anthropicComplianceLogs" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.anthropicComplianceLogs"></a>

```java
public IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference getAnthropicComplianceLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.internalValue"></a>

```java
public IntegrationClaudeComplianceAccountDataflows getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows">IntegrationClaudeComplianceAccountDataflows</a>

---



