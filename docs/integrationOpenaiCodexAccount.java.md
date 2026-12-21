# `integrationOpenaiCodexAccount` Submodule <a name="`integrationOpenaiCodexAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiCodexAccount <a name="IntegrationOpenaiCodexAccount" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account datadog_integration_openai_codex_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccount;

IntegrationOpenaiCodexAccount.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationOpenaiCodexAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationOpenaiCodexAccountSettings)
//  .dataflows(IntegrationOpenaiCodexAccountDataflows)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | Authentication configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | Settings configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | Data Datadog collects from OpenAI Codex, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

Authentication configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#authentication IntegrationOpenaiCodexAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#name IntegrationOpenaiCodexAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

Settings configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#settings IntegrationOpenaiCodexAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

Data Datadog collects from OpenAI Codex, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#dataflows IntegrationOpenaiCodexAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication"></a>

```java
public void putAuthentication(IntegrationOpenaiCodexAccountAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows"></a>

```java
public void putDataflows(IntegrationOpenaiCodexAccountDataflows value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings"></a>

```java
public void putSettings(IntegrationOpenaiCodexAccountSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetDataflows"></a>

```java
public void resetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiCodexAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccount;

IntegrationOpenaiCodexAccount.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccount;

IntegrationOpenaiCodexAccount.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccount;

IntegrationOpenaiCodexAccount.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccount;

IntegrationOpenaiCodexAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),IntegrationOpenaiCodexAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a IntegrationOpenaiCodexAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the IntegrationOpenaiCodexAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing IntegrationOpenaiCodexAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiCodexAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference">IntegrationOpenaiCodexAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference">IntegrationOpenaiCodexAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference">IntegrationOpenaiCodexAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authentication"></a>

```java
public IntegrationOpenaiCodexAccountAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference">IntegrationOpenaiCodexAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflows"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOutputReference getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference">IntegrationOpenaiCodexAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settings"></a>

```java
public IntegrationOpenaiCodexAccountSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference">IntegrationOpenaiCodexAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authenticationInput"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflowsInput"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountDataflows getDataflowsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settingsInput"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiCodexAccountAuthentication <a name="IntegrationOpenaiCodexAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountAuthentication;

IntegrationOpenaiCodexAccountAuthentication.builder()
//  .openAiCodexIntegrationAccountBearerTokenAuth(IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.property.openAiCodexIntegrationAccountBearerTokenAuth">openAiCodexIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `openAiCodexIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="openAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.property.openAiCodexIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth getOpenAiCodexIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#open_ai_codex_integration_account_bearer_token_auth IntegrationOpenaiCodexAccount#open_ai_codex_integration_account_bearer_token_auth}

---

### IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth;

IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.builder()
//  .authType(java.lang.String)
//  .token(java.lang.String)
//  .tokenWo(java.lang.String)
//  .tokenWoVersion(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>java.lang.String</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>java.lang.String</code> | Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#auth_type IntegrationOpenaiCodexAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token IntegrationOpenaiCodexAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo IntegrationOpenaiCodexAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo_version IntegrationOpenaiCodexAccount#token_wo_version}

---

### IntegrationOpenaiCodexAccountConfig <a name="IntegrationOpenaiCodexAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountConfig;

IntegrationOpenaiCodexAccountConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationOpenaiCodexAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationOpenaiCodexAccountSettings)
//  .dataflows(IntegrationOpenaiCodexAccountDataflows)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | Authentication configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | Settings configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | Data Datadog collects from OpenAI Codex, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.authentication"></a>

```java
public IntegrationOpenaiCodexAccountAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

Authentication configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#authentication IntegrationOpenaiCodexAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#name IntegrationOpenaiCodexAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.settings"></a>

```java
public IntegrationOpenaiCodexAccountSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

Settings configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#settings IntegrationOpenaiCodexAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dataflows"></a>

```java
public IntegrationOpenaiCodexAccountDataflows getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

Data Datadog collects from OpenAI Codex, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#dataflows IntegrationOpenaiCodexAccount#dataflows}

---

### IntegrationOpenaiCodexAccountDataflows <a name="IntegrationOpenaiCodexAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflows;

IntegrationOpenaiCodexAccountDataflows.builder()
//  .openaiCodexDora(IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora)
//  .openaiCodexTurnMetrics(IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexDora">openaiCodexDora</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexTurnMetrics">openaiCodexTurnMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts. |

---

##### `openaiCodexDora`<sup>Optional</sup> <a name="openaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexDora"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora getOpenaiCodexDora();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_dora IntegrationOpenaiCodexAccount#openai_codex_dora}

---

##### `openaiCodexTurnMetrics`<sup>Optional</sup> <a name="openaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexTurnMetrics"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics getOpenaiCodexTurnMetrics();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts.

Turn cost is a provider estimate and can differ from invoiced charges. Requires the `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` scope on the key in `authentication`. Without this scope, the dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_turn_metrics IntegrationOpenaiCodexAccount#openai_codex_turn_metrics}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora;

IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus;

IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus.builder()
    .build();
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics;

IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics.builder()
    .build();
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus;

IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus.builder()
    .build();
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics;

IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus;

IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus.builder()
    .build();
```


### IntegrationOpenaiCodexAccountSettings <a name="IntegrationOpenaiCodexAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountSettings;

IntegrationOpenaiCodexAccountSettings.builder()
    .codexWorkspaceId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.property.codexWorkspaceId">codexWorkspaceId</a></code> | <code>java.lang.String</code> | ID of the Codex workspace to collect data from. |

---

##### `codexWorkspaceId`<sup>Required</sup> <a name="codexWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.property.codexWorkspaceId"></a>

```java
public java.lang.String getCodexWorkspaceId();
```

- *Type:* java.lang.String

ID of the Codex workspace to collect data from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#codex_workspace_id IntegrationOpenaiCodexAccount#codex_workspace_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference;

new IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```java
public void resetAuthType()
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```java
public void resetToken()
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```java
public void resetTokenWo()
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```java
public void resetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```java
public java.lang.String getAuthTypeInput();
```

- *Type:* java.lang.String

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```java
public java.lang.String getTokenInput();
```

- *Type:* java.lang.String

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```java
public java.lang.String getTokenWoInput();
```

- *Type:* java.lang.String

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```java
public java.lang.String getTokenWoVersionInput();
```

- *Type:* java.lang.String

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiCodexAccountAuthenticationOutputReference <a name="IntegrationOpenaiCodexAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountAuthenticationOutputReference;

new IntegrationOpenaiCodexAccountAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth">putOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resetOpenAiCodexIntegrationAccountBearerTokenAuth">resetOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenAiCodexIntegrationAccountBearerTokenAuth` <a name="putOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

```java
public void putOpenAiCodexIntegrationAccountBearerTokenAuth(IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---

##### `resetOpenAiCodexIntegrationAccountBearerTokenAuth` <a name="resetOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resetOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

```java
public void resetOpenAiCodexIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuth">openAiCodexIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuthInput">openAiCodexIntegrationAccountBearerTokenAuthInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openAiCodexIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="openAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference getOpenAiCodexIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `openAiCodexIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="openAiCodexIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuthInput"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth getOpenAiCodexIntegrationAccountBearerTokenAuthInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.status"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.enabled">enabled</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.enabled"></a>

```java
public IResolvable getEnabled();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.status"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.status"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountDataflowsOutputReference;

new IntegrationOpenaiCodexAccountDataflowsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora">putOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics">putOpenaiCodexTurnMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexDora">resetOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexTurnMetrics">resetOpenaiCodexTurnMetrics</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenaiCodexDora` <a name="putOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora"></a>

```java
public void putOpenaiCodexDora(IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---

##### `putOpenaiCodexTurnMetrics` <a name="putOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics"></a>

```java
public void putOpenaiCodexTurnMetrics(IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---

##### `resetOpenaiCodexDora` <a name="resetOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexDora"></a>

```java
public void resetOpenaiCodexDora()
```

##### `resetOpenaiCodexTurnMetrics` <a name="resetOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexTurnMetrics"></a>

```java
public void resetOpenaiCodexTurnMetrics()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDora">openaiCodexDora</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexMetrics">openaiCodexMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetrics">openaiCodexTurnMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDoraInput">openaiCodexDoraInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetricsInput">openaiCodexTurnMetricsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openaiCodexDora`<sup>Required</sup> <a name="openaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDora"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference getOpenaiCodexDora();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference</a>

---

##### `openaiCodexMetrics`<sup>Required</sup> <a name="openaiCodexMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexMetrics"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference getOpenaiCodexMetrics();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference</a>

---

##### `openaiCodexTurnMetrics`<sup>Required</sup> <a name="openaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetrics"></a>

```java
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference getOpenaiCodexTurnMetrics();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference</a>

---

##### `openaiCodexDoraInput`<sup>Optional</sup> <a name="openaiCodexDoraInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDoraInput"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora getOpenaiCodexDoraInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---

##### `openaiCodexTurnMetricsInput`<sup>Optional</sup> <a name="openaiCodexTurnMetricsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetricsInput"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics getOpenaiCodexTurnMetricsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountDataflows getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---


### IntegrationOpenaiCodexAccountSettingsOutputReference <a name="IntegrationOpenaiCodexAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_codex_account.IntegrationOpenaiCodexAccountSettingsOutputReference;

new IntegrationOpenaiCodexAccountSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceIdInput">codexWorkspaceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceId">codexWorkspaceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `codexWorkspaceIdInput`<sup>Optional</sup> <a name="codexWorkspaceIdInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceIdInput"></a>

```java
public java.lang.String getCodexWorkspaceIdInput();
```

- *Type:* java.lang.String

---

##### `codexWorkspaceId`<sup>Required</sup> <a name="codexWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceId"></a>

```java
public java.lang.String getCodexWorkspaceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiCodexAccountSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---



