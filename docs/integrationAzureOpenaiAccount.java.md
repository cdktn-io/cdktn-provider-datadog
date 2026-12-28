# `integrationAzureOpenaiAccount` Submodule <a name="`integrationAzureOpenaiAccount` Submodule" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationAzureOpenaiAccount <a name="IntegrationAzureOpenaiAccount" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account | datadog_integration_azure_openai_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccount;

IntegrationAzureOpenaiAccount.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationAzureOpenaiAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationAzureOpenaiAccountSettings)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | Authentication configured on the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | Settings configured on the Azure OpenAI integration account. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

Authentication configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#authentication | IntegrationAzureOpenaiAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#name | IntegrationAzureOpenaiAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

Settings configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#settings | IntegrationAzureOpenaiAccount#settings}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings">putSettings</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication"></a>

```java
public void putAuthentication(IntegrationAzureOpenaiAccountAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings"></a>

```java
public void putSettings(IntegrationAzureOpenaiAccountSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationAzureOpenaiAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccount;

IntegrationAzureOpenaiAccount.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccount;

IntegrationAzureOpenaiAccount.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccount;

IntegrationAzureOpenaiAccount.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccount;

IntegrationAzureOpenaiAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),IntegrationAzureOpenaiAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a IntegrationAzureOpenaiAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the IntegrationAzureOpenaiAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing IntegrationAzureOpenaiAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationAzureOpenaiAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference">IntegrationAzureOpenaiAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference">IntegrationAzureOpenaiAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authentication"></a>

```java
public IntegrationAzureOpenaiAccountAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference">IntegrationAzureOpenaiAccountAuthenticationOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settings"></a>

```java
public IntegrationAzureOpenaiAccountSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference">IntegrationAzureOpenaiAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authenticationInput"></a>

```java
public IResolvable|IntegrationAzureOpenaiAccountAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settingsInput"></a>

```java
public IResolvable|IntegrationAzureOpenaiAccountSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationAzureOpenaiAccountAuthentication <a name="IntegrationAzureOpenaiAccountAuthentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccountAuthentication;

IntegrationAzureOpenaiAccountAuthentication.builder()
//  .azureOpenAiIntegrationAccountBearerTokenAuth(IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.property.azureOpenAiIntegrationAccountBearerTokenAuth">azureOpenAiIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `azureOpenAiIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="azureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.property.azureOpenAiIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth getAzureOpenAiIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#azure_open_ai_integration_account_bearer_token_auth | IntegrationAzureOpenaiAccount#azure_open_ai_integration_account_bearer_token_auth}

---

### IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth <a name="IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth;

IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.builder()
//  .authType(java.lang.String)
//  .token(java.lang.String)
//  .tokenWo(java.lang.String)
//  .tokenWoVersion(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>java.lang.String</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>java.lang.String</code> | Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#auth_type | IntegrationAzureOpenaiAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.

Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token | IntegrationAzureOpenaiAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.

This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo | IntegrationAzureOpenaiAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo_version | IntegrationAzureOpenaiAccount#token_wo_version}

---

### IntegrationAzureOpenaiAccountConfig <a name="IntegrationAzureOpenaiAccountConfig" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccountConfig;

IntegrationAzureOpenaiAccountConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationAzureOpenaiAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationAzureOpenaiAccountSettings)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | Authentication configured on the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | Settings configured on the Azure OpenAI integration account. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.authentication"></a>

```java
public IntegrationAzureOpenaiAccountAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

Authentication configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#authentication | IntegrationAzureOpenaiAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#name | IntegrationAzureOpenaiAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.settings"></a>

```java
public IntegrationAzureOpenaiAccountSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

Settings configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#settings | IntegrationAzureOpenaiAccount#settings}

---

### IntegrationAzureOpenaiAccountSettings <a name="IntegrationAzureOpenaiAccountSettings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccountSettings;

IntegrationAzureOpenaiAccountSettings.builder()
    .deploymentId(java.lang.String)
    .modelVersion(java.lang.String)
    .resourceId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.deploymentId">deploymentId</a></code> | <code>java.lang.String</code> | Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.modelVersion">modelVersion</a></code> | <code>java.lang.String</code> | Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.resourceId">resourceId</a></code> | <code>java.lang.String</code> | Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`. |

---

##### `deploymentId`<sup>Required</sup> <a name="deploymentId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.deploymentId"></a>

```java
public java.lang.String getDeploymentId();
```

- *Type:* java.lang.String

Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#deployment_id | IntegrationAzureOpenaiAccount#deployment_id}

---

##### `modelVersion`<sup>Required</sup> <a name="modelVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.modelVersion"></a>

```java
public java.lang.String getModelVersion();
```

- *Type:* java.lang.String

Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#model_version | IntegrationAzureOpenaiAccount#model_version}

---

##### `resourceId`<sup>Required</sup> <a name="resourceId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.resourceId"></a>

```java
public java.lang.String getResourceId();
```

- *Type:* java.lang.String

Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#resource_id | IntegrationAzureOpenaiAccount#resource_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference;

new IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```java
public void resetAuthType()
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```java
public void resetToken()
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```java
public void resetTokenWo()
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```java
public void resetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```java
public java.lang.String getAuthTypeInput();
```

- *Type:* java.lang.String

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```java
public java.lang.String getTokenInput();
```

- *Type:* java.lang.String

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```java
public java.lang.String getTokenWoInput();
```

- *Type:* java.lang.String

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```java
public java.lang.String getTokenWoVersionInput();
```

- *Type:* java.lang.String

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

---


### IntegrationAzureOpenaiAccountAuthenticationOutputReference <a name="IntegrationAzureOpenaiAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccountAuthenticationOutputReference;

new IntegrationAzureOpenaiAccountAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth">putAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resetAzureOpenAiIntegrationAccountBearerTokenAuth">resetAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAzureOpenAiIntegrationAccountBearerTokenAuth` <a name="putAzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

```java
public void putAzureOpenAiIntegrationAccountBearerTokenAuth(IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

---

##### `resetAzureOpenAiIntegrationAccountBearerTokenAuth` <a name="resetAzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resetAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

```java
public void resetAzureOpenAiIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuth">azureOpenAiIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuthInput">azureOpenAiIntegrationAccountBearerTokenAuthInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `azureOpenAiIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="azureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference getAzureOpenAiIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `azureOpenAiIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="azureOpenAiIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuthInput"></a>

```java
public IResolvable|IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth getAzureOpenAiIntegrationAccountBearerTokenAuthInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationAzureOpenaiAccountAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

---


### IntegrationAzureOpenaiAccountSettingsOutputReference <a name="IntegrationAzureOpenaiAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_azure_openai_account.IntegrationAzureOpenaiAccountSettingsOutputReference;

new IntegrationAzureOpenaiAccountSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentIdInput">deploymentIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersionInput">modelVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceIdInput">resourceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentId">deploymentId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersion">modelVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceId">resourceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `deploymentIdInput`<sup>Optional</sup> <a name="deploymentIdInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentIdInput"></a>

```java
public java.lang.String getDeploymentIdInput();
```

- *Type:* java.lang.String

---

##### `modelVersionInput`<sup>Optional</sup> <a name="modelVersionInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersionInput"></a>

```java
public java.lang.String getModelVersionInput();
```

- *Type:* java.lang.String

---

##### `resourceIdInput`<sup>Optional</sup> <a name="resourceIdInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceIdInput"></a>

```java
public java.lang.String getResourceIdInput();
```

- *Type:* java.lang.String

---

##### `deploymentId`<sup>Required</sup> <a name="deploymentId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentId"></a>

```java
public java.lang.String getDeploymentId();
```

- *Type:* java.lang.String

---

##### `modelVersion`<sup>Required</sup> <a name="modelVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersion"></a>

```java
public java.lang.String getModelVersion();
```

- *Type:* java.lang.String

---

##### `resourceId`<sup>Required</sup> <a name="resourceId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceId"></a>

```java
public java.lang.String getResourceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationAzureOpenaiAccountSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

---



