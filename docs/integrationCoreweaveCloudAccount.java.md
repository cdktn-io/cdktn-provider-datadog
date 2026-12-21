# `integrationCoreweaveCloudAccount` Submodule <a name="`integrationCoreweaveCloudAccount` Submodule" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationCoreweaveCloudAccount <a name="IntegrationCoreweaveCloudAccount" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account datadog_integration_coreweave_cloud_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccount;

IntegrationCoreweaveCloudAccount.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationCoreweaveCloudAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationCoreweaveCloudAccountSettings)
//  .dataflows(IntegrationCoreweaveCloudAccountDataflows)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | Authentication configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | Settings configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | Data Datadog collects from CoreWeave, keyed by dataflow id. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

Authentication configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#authentication IntegrationCoreweaveCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#name IntegrationCoreweaveCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

Settings configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#settings IntegrationCoreweaveCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

Data Datadog collects from CoreWeave, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#dataflows IntegrationCoreweaveCloudAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication"></a>

```java
public void putAuthentication(IntegrationCoreweaveCloudAccountAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows"></a>

```java
public void putDataflows(IntegrationCoreweaveCloudAccountDataflows value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings"></a>

```java
public void putSettings(IntegrationCoreweaveCloudAccountSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetDataflows"></a>

```java
public void resetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccount;

IntegrationCoreweaveCloudAccount.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccount;

IntegrationCoreweaveCloudAccount.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccount;

IntegrationCoreweaveCloudAccount.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccount;

IntegrationCoreweaveCloudAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),IntegrationCoreweaveCloudAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the IntegrationCoreweaveCloudAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing IntegrationCoreweaveCloudAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationCoreweaveCloudAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference">IntegrationCoreweaveCloudAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference">IntegrationCoreweaveCloudAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference">IntegrationCoreweaveCloudAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authentication"></a>

```java
public IntegrationCoreweaveCloudAccountAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference">IntegrationCoreweaveCloudAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflows"></a>

```java
public IntegrationCoreweaveCloudAccountDataflowsOutputReference getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference">IntegrationCoreweaveCloudAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settings"></a>

```java
public IntegrationCoreweaveCloudAccountSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference">IntegrationCoreweaveCloudAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authenticationInput"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflowsInput"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountDataflows getDataflowsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settingsInput"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationCoreweaveCloudAccountAuthentication <a name="IntegrationCoreweaveCloudAccountAuthentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountAuthentication;

IntegrationCoreweaveCloudAccountAuthentication.builder()
//  .coreWeaveCloudIntegrationAccountApiTokenAuth(IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.property.coreWeaveCloudIntegrationAccountApiTokenAuth">coreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | The API token authentication method configured on the account. |

---

##### `coreWeaveCloudIntegrationAccountApiTokenAuth`<sup>Optional</sup> <a name="coreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.property.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```java
public IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth getCoreWeaveCloudIntegrationAccountApiTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

The API token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#core_weave_cloud_integration_account_api_token_auth IntegrationCoreweaveCloudAccount#core_weave_cloud_integration_account_api_token_auth}

---

### IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth <a name="IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth;

IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.builder()
//  .apiToken(java.lang.String)
//  .apiTokenWo(java.lang.String)
//  .apiTokenWoVersion(java.lang.String)
//  .authType(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiToken">apiToken</a></code> | <code>java.lang.String</code> | Secret CoreWeave API access token used to authenticate with CoreWeave. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWo">apiTokenWo</a></code> | <code>java.lang.String</code> | Secret CoreWeave API access token used to authenticate with CoreWeave. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWoVersion">apiTokenWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for api_token_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.authType">authType</a></code> | <code>java.lang.String</code> | The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`. |

---

##### `apiToken`<sup>Optional</sup> <a name="apiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiToken"></a>

```java
public java.lang.String getApiToken();
```

- *Type:* java.lang.String

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. Exactly one of `api_token` or `api_token_wo` must be set. Prefer `api_token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token IntegrationCoreweaveCloudAccount#api_token}

---

##### `apiTokenWo`<sup>Optional</sup> <a name="apiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWo"></a>

```java
public java.lang.String getApiTokenWo();
```

- *Type:* java.lang.String

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo IntegrationCoreweaveCloudAccount#api_token_wo}

---

##### `apiTokenWoVersion`<sup>Optional</sup> <a name="apiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWoVersion"></a>

```java
public java.lang.String getApiTokenWoVersion();
```

- *Type:* java.lang.String

Version trigger for api_token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo_version IntegrationCoreweaveCloudAccount#api_token_wo_version}

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#auth_type IntegrationCoreweaveCloudAccount#auth_type}

---

### IntegrationCoreweaveCloudAccountConfig <a name="IntegrationCoreweaveCloudAccountConfig" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountConfig;

IntegrationCoreweaveCloudAccountConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationCoreweaveCloudAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationCoreweaveCloudAccountSettings)
//  .dataflows(IntegrationCoreweaveCloudAccountDataflows)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | Authentication configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | Settings configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | Data Datadog collects from CoreWeave, keyed by dataflow id. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.authentication"></a>

```java
public IntegrationCoreweaveCloudAccountAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

Authentication configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#authentication IntegrationCoreweaveCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#name IntegrationCoreweaveCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.settings"></a>

```java
public IntegrationCoreweaveCloudAccountSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

Settings configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#settings IntegrationCoreweaveCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dataflows"></a>

```java
public IntegrationCoreweaveCloudAccountDataflows getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

Data Datadog collects from CoreWeave, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#dataflows IntegrationCoreweaveCloudAccount#dataflows}

---

### IntegrationCoreweaveCloudAccountDataflows <a name="IntegrationCoreweaveCloudAccountDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountDataflows;

IntegrationCoreweaveCloudAccountDataflows.builder()
//  .coreweaveCloudLogs(IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs)
//  .coreweaveCloudMetrics(IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudLogs">coreweaveCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudMetrics">coreweaveCloudMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those. |

---

##### `coreweaveCloudLogs`<sup>Optional</sup> <a name="coreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudLogs"></a>

```java
public IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs getCoreweaveCloudLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`.

Logs from your own workloads and Kubernetes audit logs are not collected. Logs are sent with `source:coreweave`, with CoreWeave log labels such as `namespace`, `app`, and `systemd_unit` added as tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_logs IntegrationCoreweaveCloudAccount#coreweave_cloud_logs}

---

##### `coreweaveCloudMetrics`<sup>Optional</sup> <a name="coreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudMetrics"></a>

```java
public IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics getCoreweaveCloudMetrics();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_metrics IntegrationCoreweaveCloudAccount#coreweave_cloud_metrics}

---

### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs;

IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics;

IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

### IntegrationCoreweaveCloudAccountSettings <a name="IntegrationCoreweaveCloudAccountSettings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountSettings;

IntegrationCoreweaveCloudAccountSettings.builder()
//  .accountTags(java.util.List<java.lang.String>)
//  .clusterFilters(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.accountTags">accountTags</a></code> | <code>java.util.List<java.lang.String></code> | Tags added to all data collected from this CoreWeave account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.clusterFilters">clusterFilters</a></code> | <code>java.util.List<java.lang.String></code> | Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured. |

---

##### `accountTags`<sup>Optional</sup> <a name="accountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.accountTags"></a>

```java
public java.util.List<java.lang.String> getAccountTags();
```

- *Type:* java.util.List<java.lang.String>

Tags added to all data collected from this CoreWeave account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#account_tags IntegrationCoreweaveCloudAccount#account_tags}

---

##### `clusterFilters`<sup>Optional</sup> <a name="clusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.clusterFilters"></a>

```java
public java.util.List<java.lang.String> getClusterFilters();
```

- *Type:* java.util.List<java.lang.String>

Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#cluster_filters IntegrationCoreweaveCloudAccount#cluster_filters}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference <a name="IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference;

new IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiToken">resetApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWo">resetApiTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWoVersion">resetApiTokenWoVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetApiToken` <a name="resetApiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiToken"></a>

```java
public void resetApiToken()
```

##### `resetApiTokenWo` <a name="resetApiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWo"></a>

```java
public void resetApiTokenWo()
```

##### `resetApiTokenWoVersion` <a name="resetApiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWoVersion"></a>

```java
public void resetApiTokenWoVersion()
```

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetAuthType"></a>

```java
public void resetAuthType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenInput">apiTokenInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoInput">apiTokenWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersionInput">apiTokenWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiToken">apiToken</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWo">apiTokenWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersion">apiTokenWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authType">authType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `apiTokenInput`<sup>Optional</sup> <a name="apiTokenInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenInput"></a>

```java
public java.lang.String getApiTokenInput();
```

- *Type:* java.lang.String

---

##### `apiTokenWoInput`<sup>Optional</sup> <a name="apiTokenWoInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoInput"></a>

```java
public java.lang.String getApiTokenWoInput();
```

- *Type:* java.lang.String

---

##### `apiTokenWoVersionInput`<sup>Optional</sup> <a name="apiTokenWoVersionInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersionInput"></a>

```java
public java.lang.String getApiTokenWoVersionInput();
```

- *Type:* java.lang.String

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authTypeInput"></a>

```java
public java.lang.String getAuthTypeInput();
```

- *Type:* java.lang.String

---

##### `apiToken`<sup>Required</sup> <a name="apiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiToken"></a>

```java
public java.lang.String getApiToken();
```

- *Type:* java.lang.String

---

##### ~~`apiTokenWo`~~<sup>Required</sup> <a name="apiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getApiTokenWo();
```

- *Type:* java.lang.String

---

##### `apiTokenWoVersion`<sup>Required</sup> <a name="apiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersion"></a>

```java
public java.lang.String getApiTokenWoVersion();
```

- *Type:* java.lang.String

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---


### IntegrationCoreweaveCloudAccountAuthenticationOutputReference <a name="IntegrationCoreweaveCloudAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountAuthenticationOutputReference;

new IntegrationCoreweaveCloudAccountAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth">putCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resetCoreWeaveCloudIntegrationAccountApiTokenAuth">resetCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCoreWeaveCloudIntegrationAccountApiTokenAuth` <a name="putCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```java
public void putCoreWeaveCloudIntegrationAccountApiTokenAuth(IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---

##### `resetCoreWeaveCloudIntegrationAccountApiTokenAuth` <a name="resetCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resetCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```java
public void resetCoreWeaveCloudIntegrationAccountApiTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuth">coreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuthInput">coreWeaveCloudIntegrationAccountApiTokenAuthInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `coreWeaveCloudIntegrationAccountApiTokenAuth`<sup>Required</sup> <a name="coreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```java
public IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference getCoreWeaveCloudIntegrationAccountApiTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference</a>

---

##### `coreWeaveCloudIntegrationAccountApiTokenAuthInput`<sup>Optional</sup> <a name="coreWeaveCloudIntegrationAccountApiTokenAuthInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuthInput"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth getCoreWeaveCloudIntegrationAccountApiTokenAuthInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---


### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference;

new IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---


### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference;

new IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---


### IntegrationCoreweaveCloudAccountDataflowsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountDataflowsOutputReference;

new IntegrationCoreweaveCloudAccountDataflowsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs">putCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics">putCoreweaveCloudMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudLogs">resetCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudMetrics">resetCoreweaveCloudMetrics</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCoreweaveCloudLogs` <a name="putCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs"></a>

```java
public void putCoreweaveCloudLogs(IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---

##### `putCoreweaveCloudMetrics` <a name="putCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics"></a>

```java
public void putCoreweaveCloudMetrics(IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---

##### `resetCoreweaveCloudLogs` <a name="resetCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudLogs"></a>

```java
public void resetCoreweaveCloudLogs()
```

##### `resetCoreweaveCloudMetrics` <a name="resetCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudMetrics"></a>

```java
public void resetCoreweaveCloudMetrics()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogs">coreweaveCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetrics">coreweaveCloudMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogsInput">coreweaveCloudLogsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetricsInput">coreweaveCloudMetricsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `coreweaveCloudLogs`<sup>Required</sup> <a name="coreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogs"></a>

```java
public IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference getCoreweaveCloudLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference</a>

---

##### `coreweaveCloudMetrics`<sup>Required</sup> <a name="coreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetrics"></a>

```java
public IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference getCoreweaveCloudMetrics();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference</a>

---

##### `coreweaveCloudLogsInput`<sup>Optional</sup> <a name="coreweaveCloudLogsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogsInput"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs getCoreweaveCloudLogsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---

##### `coreweaveCloudMetricsInput`<sup>Optional</sup> <a name="coreweaveCloudMetricsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetricsInput"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics getCoreweaveCloudMetricsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountDataflows getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---


### IntegrationCoreweaveCloudAccountSettingsOutputReference <a name="IntegrationCoreweaveCloudAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_coreweave_cloud_account.IntegrationCoreweaveCloudAccountSettingsOutputReference;

new IntegrationCoreweaveCloudAccountSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetAccountTags">resetAccountTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetClusterFilters">resetClusterFilters</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAccountTags` <a name="resetAccountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetAccountTags"></a>

```java
public void resetAccountTags()
```

##### `resetClusterFilters` <a name="resetClusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetClusterFilters"></a>

```java
public void resetClusterFilters()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTagsInput">accountTagsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFiltersInput">clusterFiltersInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTags">accountTags</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFilters">clusterFilters</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accountTagsInput`<sup>Optional</sup> <a name="accountTagsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTagsInput"></a>

```java
public java.util.List<java.lang.String> getAccountTagsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `clusterFiltersInput`<sup>Optional</sup> <a name="clusterFiltersInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFiltersInput"></a>

```java
public java.util.List<java.lang.String> getClusterFiltersInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `accountTags`<sup>Required</sup> <a name="accountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTags"></a>

```java
public java.util.List<java.lang.String> getAccountTags();
```

- *Type:* java.util.List<java.lang.String>

---

##### `clusterFilters`<sup>Required</sup> <a name="clusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFilters"></a>

```java
public java.util.List<java.lang.String> getClusterFilters();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationCoreweaveCloudAccountSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---



