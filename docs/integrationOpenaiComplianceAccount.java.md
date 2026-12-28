# `integrationOpenaiComplianceAccount` Submodule <a name="`integrationOpenaiComplianceAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiComplianceAccount <a name="IntegrationOpenaiComplianceAccount" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account | datadog_integration_openai_compliance_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccount;

IntegrationOpenaiComplianceAccount.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationOpenaiComplianceAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationOpenaiComplianceAccountSettings)
//  .dataflows(IntegrationOpenaiComplianceAccountDataflows)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | Authentication configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | Settings configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | Data Datadog collects from OpenAI Compliance, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

Authentication configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#authentication | IntegrationOpenaiComplianceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#name | IntegrationOpenaiComplianceAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

Settings configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#settings | IntegrationOpenaiComplianceAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

Data Datadog collects from OpenAI Compliance, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#dataflows | IntegrationOpenaiComplianceAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication"></a>

```java
public void putAuthentication(IntegrationOpenaiComplianceAccountAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows"></a>

```java
public void putDataflows(IntegrationOpenaiComplianceAccountDataflows value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings"></a>

```java
public void putSettings(IntegrationOpenaiComplianceAccountSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetDataflows"></a>

```java
public void resetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiComplianceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccount;

IntegrationOpenaiComplianceAccount.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccount;

IntegrationOpenaiComplianceAccount.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccount;

IntegrationOpenaiComplianceAccount.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccount;

IntegrationOpenaiComplianceAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),IntegrationOpenaiComplianceAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a IntegrationOpenaiComplianceAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the IntegrationOpenaiComplianceAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing IntegrationOpenaiComplianceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiComplianceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference">IntegrationOpenaiComplianceAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authentication"></a>

```java
public IntegrationOpenaiComplianceAccountAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflows"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOutputReference getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settings"></a>

```java
public IntegrationOpenaiComplianceAccountSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference">IntegrationOpenaiComplianceAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authenticationInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflowsInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflows getDataflowsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settingsInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiComplianceAccountAuthentication <a name="IntegrationOpenaiComplianceAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountAuthentication;

IntegrationOpenaiComplianceAccountAuthentication.builder()
//  .openAiComplianceIntegrationAccountBearerTokenAuth(IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.property.openAiComplianceIntegrationAccountBearerTokenAuth">openAiComplianceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `openAiComplianceIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="openAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.property.openAiComplianceIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth getOpenAiComplianceIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#open_ai_compliance_integration_account_bearer_token_auth | IntegrationOpenaiComplianceAccount#open_ai_compliance_integration_account_bearer_token_auth}

---

### IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth;

IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.builder()
//  .authType(java.lang.String)
//  .token(java.lang.String)
//  .tokenWo(java.lang.String)
//  .tokenWoVersion(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>java.lang.String</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>java.lang.String</code> | Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. This write-only value is not stored in Terraform state. Requires Terraform 1.11+. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#auth_type | IntegrationOpenaiComplianceAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token | IntegrationOpenaiComplianceAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo | IntegrationOpenaiComplianceAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo_version | IntegrationOpenaiComplianceAccount#token_wo_version}

---

### IntegrationOpenaiComplianceAccountConfig <a name="IntegrationOpenaiComplianceAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountConfig;

IntegrationOpenaiComplianceAccountConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationOpenaiComplianceAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationOpenaiComplianceAccountSettings)
//  .dataflows(IntegrationOpenaiComplianceAccountDataflows)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | Authentication configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | Settings configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | Data Datadog collects from OpenAI Compliance, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.authentication"></a>

```java
public IntegrationOpenaiComplianceAccountAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

Authentication configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#authentication | IntegrationOpenaiComplianceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#name | IntegrationOpenaiComplianceAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.settings"></a>

```java
public IntegrationOpenaiComplianceAccountSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

Settings configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#settings | IntegrationOpenaiComplianceAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dataflows"></a>

```java
public IntegrationOpenaiComplianceAccountDataflows getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

Data Datadog collects from OpenAI Compliance, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#dataflows | IntegrationOpenaiComplianceAccount#dataflows}

---

### IntegrationOpenaiComplianceAccountDataflows <a name="IntegrationOpenaiComplianceAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflows;

IntegrationOpenaiComplianceAccountDataflows.builder()
//  .openaiComplianceAgentConsole(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole)
//  .openaiComplianceAppAuthLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs)
//  .openaiComplianceAppLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs)
//  .openaiComplianceAuditLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs)
//  .openaiComplianceAuthLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs)
//  .openaiComplianceCodexLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs)
//  .openaiComplianceCodexSecurityLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs)
//  .openaiComplianceConversationMessages(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAgentConsole">openaiComplianceAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a></code> | ChatGPT conversation messages, shown in Agent Console. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppAuthLogs">openaiComplianceAppAuthLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a></code> | Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppLogs">openaiComplianceAppLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuditLogs">openaiComplianceAuditLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a></code> | Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuthLogs">openaiComplianceAuthLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a></code> | User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexLogs">openaiComplianceCodexLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a></code> | Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexSecurityLogs">openaiComplianceCodexSecurityLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a></code> | Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceConversationMessages">openaiComplianceConversationMessages</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a></code> | User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data. |

---

##### `openaiComplianceAgentConsole`<sup>Optional</sup> <a name="openaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAgentConsole"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole getOpenaiComplianceAgentConsole();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

ChatGPT conversation messages, shown in Agent Console.

Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_agent_console | IntegrationOpenaiComplianceAccount#openai_compliance_agent_console}

---

##### `openaiComplianceAppAuthLogs`<sup>Optional</sup> <a name="openaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppAuthLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs getOpenaiComplianceAppAuthLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_auth_logs | IntegrationOpenaiComplianceAccount#openai_compliance_app_auth_logs}

---

##### `openaiComplianceAppLogs`<sup>Optional</sup> <a name="openaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs getOpenaiComplianceAppLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_logs | IntegrationOpenaiComplianceAccount#openai_compliance_app_logs}

---

##### `openaiComplianceAuditLogs`<sup>Optional</sup> <a name="openaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuditLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs getOpenaiComplianceAuditLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_audit_logs | IntegrationOpenaiComplianceAccount#openai_compliance_audit_logs}

---

##### `openaiComplianceAuthLogs`<sup>Optional</sup> <a name="openaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuthLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs getOpenaiComplianceAuthLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_auth_logs | IntegrationOpenaiComplianceAccount#openai_compliance_auth_logs}

---

##### `openaiComplianceCodexLogs`<sup>Optional</sup> <a name="openaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs getOpenaiComplianceCodexLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_logs | IntegrationOpenaiComplianceAccount#openai_compliance_codex_logs}

---

##### `openaiComplianceCodexSecurityLogs`<sup>Optional</sup> <a name="openaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexSecurityLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs getOpenaiComplianceCodexSecurityLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_security_logs | IntegrationOpenaiComplianceAccount#openai_compliance_codex_security_logs}

---

##### `openaiComplianceConversationMessages`<sup>Optional</sup> <a name="openaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceConversationMessages"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages getOpenaiComplianceConversationMessages();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_conversation_messages | IntegrationOpenaiComplianceAccount#openai_compliance_conversation_messages}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.builder()
    .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus.builder()
    .build();
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.builder()
    .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus.builder()
    .build();
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.builder()
    .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus.builder()
    .build();
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.builder()
    .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus.builder()
    .build();
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.builder()
    .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus.builder()
    .build();
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.builder()
    .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus.builder()
    .build();
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.builder()
    .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus.builder()
    .build();
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.builder()
    .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus;

IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus.builder()
    .build();
```


### IntegrationOpenaiComplianceAccountSettings <a name="IntegrationOpenaiComplianceAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountSettings;

IntegrationOpenaiComplianceAccountSettings.builder()
    .openaiComplianceWorkspaceId(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.property.openaiComplianceWorkspaceId">openaiComplianceWorkspaceId</a></code> | <code>java.lang.String</code> | ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings. |

---

##### `openaiComplianceWorkspaceId`<sup>Required</sup> <a name="openaiComplianceWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.property.openaiComplianceWorkspaceId"></a>

```java
public java.lang.String getOpenaiComplianceWorkspaceId();
```

- *Type:* java.lang.String

ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings.

Use the workspace ID, not the organization ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_workspace_id | IntegrationOpenaiComplianceAccount#openai_compliance_workspace_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference;

new IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```java
public void resetAuthType()
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```java
public void resetToken()
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```java
public void resetTokenWo()
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```java
public void resetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```java
public java.lang.String getAuthTypeInput();
```

- *Type:* java.lang.String

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```java
public java.lang.String getTokenInput();
```

- *Type:* java.lang.String

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```java
public java.lang.String getTokenWoInput();
```

- *Type:* java.lang.String

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```java
public java.lang.String getTokenWoVersionInput();
```

- *Type:* java.lang.String

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiComplianceAccountAuthenticationOutputReference <a name="IntegrationOpenaiComplianceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountAuthenticationOutputReference;

new IntegrationOpenaiComplianceAccountAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth">putOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resetOpenAiComplianceIntegrationAccountBearerTokenAuth">resetOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenAiComplianceIntegrationAccountBearerTokenAuth` <a name="putOpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

```java
public void putOpenAiComplianceIntegrationAccountBearerTokenAuth(IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `resetOpenAiComplianceIntegrationAccountBearerTokenAuth` <a name="resetOpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resetOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

```java
public void resetOpenAiComplianceIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuth">openAiComplianceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuthInput">openAiComplianceIntegrationAccountBearerTokenAuthInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openAiComplianceIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="openAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference getOpenAiComplianceIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `openAiComplianceIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="openAiComplianceIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuthInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth getOpenAiComplianceIntegrationAccountBearerTokenAuthInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.status"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountDataflowsOutputReference;

new IntegrationOpenaiComplianceAccountDataflowsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole">putOpenaiComplianceAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs">putOpenaiComplianceAppAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs">putOpenaiComplianceAppLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs">putOpenaiComplianceAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs">putOpenaiComplianceAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs">putOpenaiComplianceCodexLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs">putOpenaiComplianceCodexSecurityLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages">putOpenaiComplianceConversationMessages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAgentConsole">resetOpenaiComplianceAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppAuthLogs">resetOpenaiComplianceAppAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppLogs">resetOpenaiComplianceAppLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuditLogs">resetOpenaiComplianceAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuthLogs">resetOpenaiComplianceAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexLogs">resetOpenaiComplianceCodexLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexSecurityLogs">resetOpenaiComplianceCodexSecurityLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceConversationMessages">resetOpenaiComplianceConversationMessages</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenaiComplianceAgentConsole` <a name="putOpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole"></a>

```java
public void putOpenaiComplianceAgentConsole(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

---

##### `putOpenaiComplianceAppAuthLogs` <a name="putOpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs"></a>

```java
public void putOpenaiComplianceAppAuthLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

---

##### `putOpenaiComplianceAppLogs` <a name="putOpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs"></a>

```java
public void putOpenaiComplianceAppLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

---

##### `putOpenaiComplianceAuditLogs` <a name="putOpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs"></a>

```java
public void putOpenaiComplianceAuditLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

---

##### `putOpenaiComplianceAuthLogs` <a name="putOpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs"></a>

```java
public void putOpenaiComplianceAuthLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

---

##### `putOpenaiComplianceCodexLogs` <a name="putOpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs"></a>

```java
public void putOpenaiComplianceCodexLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

---

##### `putOpenaiComplianceCodexSecurityLogs` <a name="putOpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs"></a>

```java
public void putOpenaiComplianceCodexSecurityLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

---

##### `putOpenaiComplianceConversationMessages` <a name="putOpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages"></a>

```java
public void putOpenaiComplianceConversationMessages(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

---

##### `resetOpenaiComplianceAgentConsole` <a name="resetOpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAgentConsole"></a>

```java
public void resetOpenaiComplianceAgentConsole()
```

##### `resetOpenaiComplianceAppAuthLogs` <a name="resetOpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppAuthLogs"></a>

```java
public void resetOpenaiComplianceAppAuthLogs()
```

##### `resetOpenaiComplianceAppLogs` <a name="resetOpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppLogs"></a>

```java
public void resetOpenaiComplianceAppLogs()
```

##### `resetOpenaiComplianceAuditLogs` <a name="resetOpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuditLogs"></a>

```java
public void resetOpenaiComplianceAuditLogs()
```

##### `resetOpenaiComplianceAuthLogs` <a name="resetOpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuthLogs"></a>

```java
public void resetOpenaiComplianceAuthLogs()
```

##### `resetOpenaiComplianceCodexLogs` <a name="resetOpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexLogs"></a>

```java
public void resetOpenaiComplianceCodexLogs()
```

##### `resetOpenaiComplianceCodexSecurityLogs` <a name="resetOpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexSecurityLogs"></a>

```java
public void resetOpenaiComplianceCodexSecurityLogs()
```

##### `resetOpenaiComplianceConversationMessages` <a name="resetOpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceConversationMessages"></a>

```java
public void resetOpenaiComplianceConversationMessages()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsole">openaiComplianceAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogs">openaiComplianceAppAuthLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogs">openaiComplianceAppLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogs">openaiComplianceAuditLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogs">openaiComplianceAuthLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogs">openaiComplianceCodexLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogs">openaiComplianceCodexSecurityLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessages">openaiComplianceConversationMessages</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsoleInput">openaiComplianceAgentConsoleInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogsInput">openaiComplianceAppAuthLogsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogsInput">openaiComplianceAppLogsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogsInput">openaiComplianceAuditLogsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogsInput">openaiComplianceAuthLogsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogsInput">openaiComplianceCodexLogsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogsInput">openaiComplianceCodexSecurityLogsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessagesInput">openaiComplianceConversationMessagesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openaiComplianceAgentConsole`<sup>Required</sup> <a name="openaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsole"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference getOpenaiComplianceAgentConsole();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openaiComplianceAppAuthLogs`<sup>Required</sup> <a name="openaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference getOpenaiComplianceAppAuthLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openaiComplianceAppLogs`<sup>Required</sup> <a name="openaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference getOpenaiComplianceAppLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openaiComplianceAuditLogs`<sup>Required</sup> <a name="openaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference getOpenaiComplianceAuditLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openaiComplianceAuthLogs`<sup>Required</sup> <a name="openaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference getOpenaiComplianceAuthLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openaiComplianceCodexLogs`<sup>Required</sup> <a name="openaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference getOpenaiComplianceCodexLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openaiComplianceCodexSecurityLogs`<sup>Required</sup> <a name="openaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogs"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference getOpenaiComplianceCodexSecurityLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openaiComplianceConversationMessages`<sup>Required</sup> <a name="openaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessages"></a>

```java
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference getOpenaiComplianceConversationMessages();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `openaiComplianceAgentConsoleInput`<sup>Optional</sup> <a name="openaiComplianceAgentConsoleInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsoleInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole getOpenaiComplianceAgentConsoleInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

---

##### `openaiComplianceAppAuthLogsInput`<sup>Optional</sup> <a name="openaiComplianceAppAuthLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogsInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs getOpenaiComplianceAppAuthLogsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

---

##### `openaiComplianceAppLogsInput`<sup>Optional</sup> <a name="openaiComplianceAppLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogsInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs getOpenaiComplianceAppLogsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

---

##### `openaiComplianceAuditLogsInput`<sup>Optional</sup> <a name="openaiComplianceAuditLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogsInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs getOpenaiComplianceAuditLogsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

---

##### `openaiComplianceAuthLogsInput`<sup>Optional</sup> <a name="openaiComplianceAuthLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogsInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs getOpenaiComplianceAuthLogsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

---

##### `openaiComplianceCodexLogsInput`<sup>Optional</sup> <a name="openaiComplianceCodexLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogsInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs getOpenaiComplianceCodexLogsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

---

##### `openaiComplianceCodexSecurityLogsInput`<sup>Optional</sup> <a name="openaiComplianceCodexSecurityLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogsInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs getOpenaiComplianceCodexSecurityLogsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

---

##### `openaiComplianceConversationMessagesInput`<sup>Optional</sup> <a name="openaiComplianceConversationMessagesInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessagesInput"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages getOpenaiComplianceConversationMessagesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountDataflows getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

---


### IntegrationOpenaiComplianceAccountSettingsOutputReference <a name="IntegrationOpenaiComplianceAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_compliance_account.IntegrationOpenaiComplianceAccountSettingsOutputReference;

new IntegrationOpenaiComplianceAccountSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceIdInput">openaiComplianceWorkspaceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceId">openaiComplianceWorkspaceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openaiComplianceWorkspaceIdInput`<sup>Optional</sup> <a name="openaiComplianceWorkspaceIdInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceIdInput"></a>

```java
public java.lang.String getOpenaiComplianceWorkspaceIdInput();
```

- *Type:* java.lang.String

---

##### `openaiComplianceWorkspaceId`<sup>Required</sup> <a name="openaiComplianceWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceId"></a>

```java
public java.lang.String getOpenaiComplianceWorkspaceId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiComplianceAccountSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

---



