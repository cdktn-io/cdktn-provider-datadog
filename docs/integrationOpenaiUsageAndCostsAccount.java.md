# `integrationOpenaiUsageAndCostsAccount` Submodule <a name="`integrationOpenaiUsageAndCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiUsageAndCostsAccount <a name="IntegrationOpenaiUsageAndCostsAccount" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account datadog_integration_openai_usage_and_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccount;

IntegrationOpenaiUsageAndCostsAccount.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationOpenaiUsageAndCostsAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationOpenaiUsageAndCostsAccountSettings)
//  .dataflows(IntegrationOpenaiUsageAndCostsAccountDataflows)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | Settings configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

Authentication configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#authentication IntegrationOpenaiUsageAndCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#name IntegrationOpenaiUsageAndCostsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

Settings configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#settings IntegrationOpenaiUsageAndCostsAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#dataflows IntegrationOpenaiUsageAndCostsAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication"></a>

```java
public void putAuthentication(IntegrationOpenaiUsageAndCostsAccountAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows"></a>

```java
public void putDataflows(IntegrationOpenaiUsageAndCostsAccountDataflows value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings"></a>

```java
public void putSettings(IntegrationOpenaiUsageAndCostsAccountSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetDataflows"></a>

```java
public void resetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccount;

IntegrationOpenaiUsageAndCostsAccount.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccount;

IntegrationOpenaiUsageAndCostsAccount.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccount;

IntegrationOpenaiUsageAndCostsAccount.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccount;

IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the IntegrationOpenaiUsageAndCostsAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing IntegrationOpenaiUsageAndCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiUsageAndCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference">IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authentication"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflows"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settings"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference">IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authenticationInput"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflowsInput"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountDataflows getDataflowsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settingsInput"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiUsageAndCostsAccountAuthentication <a name="IntegrationOpenaiUsageAndCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountAuthentication;

IntegrationOpenaiUsageAndCostsAccountAuthentication.builder()
//  .openAiUsageAndCostsIntegrationAccountBearerTokenAuth(IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth">openAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `openAiUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="openAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth getOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#open_ai_usage_and_costs_integration_account_bearer_token_auth IntegrationOpenaiUsageAndCostsAccount#open_ai_usage_and_costs_integration_account_bearer_token_auth}

---

### IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth;

IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.builder()
//  .authType(java.lang.String)
//  .token(java.lang.String)
//  .tokenWo(java.lang.String)
//  .tokenWoVersion(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>java.lang.String</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>java.lang.String</code> | An admin-scoped OpenAI API key. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | An admin-scoped OpenAI API key. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#auth_type IntegrationOpenaiUsageAndCostsAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token IntegrationOpenaiUsageAndCostsAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo IntegrationOpenaiUsageAndCostsAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo_version IntegrationOpenaiUsageAndCostsAccount#token_wo_version}

---

### IntegrationOpenaiUsageAndCostsAccountConfig <a name="IntegrationOpenaiUsageAndCostsAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountConfig;

IntegrationOpenaiUsageAndCostsAccountConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationOpenaiUsageAndCostsAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationOpenaiUsageAndCostsAccountSettings)
//  .dataflows(IntegrationOpenaiUsageAndCostsAccountDataflows)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | Settings configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.authentication"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

Authentication configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#authentication IntegrationOpenaiUsageAndCostsAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#name IntegrationOpenaiUsageAndCostsAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.settings"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

Settings configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#settings IntegrationOpenaiUsageAndCostsAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dataflows"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflows getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#dataflows IntegrationOpenaiUsageAndCostsAccount#dataflows}

---

### IntegrationOpenaiUsageAndCostsAccountDataflows <a name="IntegrationOpenaiUsageAndCostsAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflows;

IntegrationOpenaiUsageAndCostsAccountDataflows.builder()
//  .openaiCloudCostData(IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.property.openaiCloudCostData">openaiCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included. |

---

##### `openaiCloudCostData`<sup>Optional</sup> <a name="openaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.property.openaiCloudCostData"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData getOpenaiCloudCostData();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#openai_cloud_cost_data IntegrationOpenaiUsageAndCostsAccount#openai_cloud_cost_data}

---

### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData;

IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#enabled IntegrationOpenaiUsageAndCostsAccount#enabled}

---

### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus;

IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus.builder()
    .build();
```


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics;

IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics.builder()
    .build();
```


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus;

IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus.builder()
    .build();
```


### IntegrationOpenaiUsageAndCostsAccountSettings <a name="IntegrationOpenaiUsageAndCostsAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountSettings;

IntegrationOpenaiUsageAndCostsAccountSettings.builder()
//  .customTags(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.property.customTags">customTags</a></code> | <code>java.lang.String</code> | Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`. |

---

##### `customTags`<sup>Optional</sup> <a name="customTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.property.customTags"></a>

```java
public java.lang.String getCustomTags();
```

- *Type:* java.lang.String

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#custom_tags IntegrationOpenaiUsageAndCostsAccount#custom_tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference;

new IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```java
public void resetAuthType()
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```java
public void resetToken()
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```java
public void resetTokenWo()
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```java
public void resetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```java
public java.lang.String getAuthTypeInput();
```

- *Type:* java.lang.String

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```java
public java.lang.String getTokenInput();
```

- *Type:* java.lang.String

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```java
public java.lang.String getTokenWoInput();
```

- *Type:* java.lang.String

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```java
public java.lang.String getTokenWoVersionInput();
```

- *Type:* java.lang.String

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference;

new IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```java
public void putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth(IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```java
public void resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth">openAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput">openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openAiUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="openAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference getOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth getOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.status"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.enabled">enabled</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.enabled"></a>

```java
public IResolvable getEnabled();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.status"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData">putOpenaiCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resetOpenaiCloudCostData">resetOpenaiCloudCostData</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenaiCloudCostData` <a name="putOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData"></a>

```java
public void putOpenaiCloudCostData(IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---

##### `resetOpenaiCloudCostData` <a name="resetOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resetOpenaiCloudCostData"></a>

```java
public void resetOpenaiCloudCostData()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostData">openaiCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiUsageMetrics">openaiUsageMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostDataInput">openaiCloudCostDataInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openaiCloudCostData`<sup>Required</sup> <a name="openaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostData"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference getOpenaiCloudCostData();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference</a>

---

##### `openaiUsageMetrics`<sup>Required</sup> <a name="openaiUsageMetrics" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiUsageMetrics"></a>

```java
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference getOpenaiUsageMetrics();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference</a>

---

##### `openaiCloudCostDataInput`<sup>Optional</sup> <a name="openaiCloudCostDataInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostDataInput"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData getOpenaiCloudCostDataInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountDataflows getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---


### IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_usage_and_costs_account.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference;

new IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resetCustomTags">resetCustomTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCustomTags` <a name="resetCustomTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resetCustomTags"></a>

```java
public void resetCustomTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTagsInput">customTagsInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTags">customTags</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `customTagsInput`<sup>Optional</sup> <a name="customTagsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTagsInput"></a>

```java
public java.lang.String getCustomTagsInput();
```

- *Type:* java.lang.String

---

##### `customTags`<sup>Required</sup> <a name="customTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTags"></a>

```java
public java.lang.String getCustomTags();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiUsageAndCostsAccountSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---



