# `integrationNebiusCloudAccount` Submodule <a name="`integrationNebiusCloudAccount` Submodule" id="@cdktn/provider-datadog.integrationNebiusCloudAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationNebiusCloudAccount <a name="IntegrationNebiusCloudAccount" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account datadog_integration_nebius_cloud_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccount;

IntegrationNebiusCloudAccount.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationNebiusCloudAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationNebiusCloudAccountSettings)
//  .dataflows(IntegrationNebiusCloudAccountDataflows)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | Authentication configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | Settings configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | Data Datadog collects from Nebius Cloud, keyed by dataflow id. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

Authentication configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#authentication IntegrationNebiusCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#name IntegrationNebiusCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

Settings configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

Data Datadog collects from Nebius Cloud, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#dataflows IntegrationNebiusCloudAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication"></a>

```java
public void putAuthentication(IntegrationNebiusCloudAccountAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows"></a>

```java
public void putDataflows(IntegrationNebiusCloudAccountDataflows value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings"></a>

```java
public void putSettings(IntegrationNebiusCloudAccountSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetDataflows"></a>

```java
public void resetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationNebiusCloudAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccount;

IntegrationNebiusCloudAccount.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccount;

IntegrationNebiusCloudAccount.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccount;

IntegrationNebiusCloudAccount.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccount;

IntegrationNebiusCloudAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),IntegrationNebiusCloudAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a IntegrationNebiusCloudAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the IntegrationNebiusCloudAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing IntegrationNebiusCloudAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationNebiusCloudAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference">IntegrationNebiusCloudAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference">IntegrationNebiusCloudAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference">IntegrationNebiusCloudAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authentication"></a>

```java
public IntegrationNebiusCloudAccountAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference">IntegrationNebiusCloudAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflows"></a>

```java
public IntegrationNebiusCloudAccountDataflowsOutputReference getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference">IntegrationNebiusCloudAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settings"></a>

```java
public IntegrationNebiusCloudAccountSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference">IntegrationNebiusCloudAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authenticationInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflowsInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflows getDataflowsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settingsInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationNebiusCloudAccountAuthentication <a name="IntegrationNebiusCloudAccountAuthentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountAuthentication;

IntegrationNebiusCloudAccountAuthentication.builder()
//  .nebiusCloudIntegrationAccountServiceAccountAuth(IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.property.nebiusCloudIntegrationAccountServiceAccountAuth">nebiusCloudIntegrationAccountServiceAccountAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | The service-account key pair authentication method configured on the account. |

---

##### `nebiusCloudIntegrationAccountServiceAccountAuth`<sup>Optional</sup> <a name="nebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.property.nebiusCloudIntegrationAccountServiceAccountAuth"></a>

```java
public IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth getNebiusCloudIntegrationAccountServiceAccountAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

The service-account key pair authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_integration_account_service_account_auth IntegrationNebiusCloudAccount#nebius_cloud_integration_account_service_account_auth}

---

### IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth <a name="IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth;

IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.builder()
    .serviceAccountId(java.lang.String)
//  .authType(java.lang.String)
//  .privateKey(java.lang.String)
//  .privateKeyWo(java.lang.String)
//  .privateKeyWoVersion(java.lang.String)
//  .publicKeyId(java.lang.String)
//  .staticApiKey(java.lang.String)
//  .staticApiKeyWo(java.lang.String)
//  .staticApiKeyWoVersion(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.serviceAccountId">serviceAccountId</a></code> | <code>java.lang.String</code> | ID of the Nebius service account the account authenticates as. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.authType">authType</a></code> | <code>java.lang.String</code> | The authentication method type. Valid values are `nebius_service_account`. Defaults to `"nebius_service_account"`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKey">privateKey</a></code> | <code>java.lang.String</code> | The private key of the authorized key pair, in PEM format. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWo">privateKeyWo</a></code> | <code>java.lang.String</code> | The private key of the authorized key pair, in PEM format. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWoVersion">privateKeyWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for private_key_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.publicKeyId">publicKeyId</a></code> | <code>java.lang.String</code> | ID of the public key half of the authorized key pair. Omitted when unset. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKey">staticApiKey</a></code> | <code>java.lang.String</code> | Nebius static API key with the OBSERVABILITY scope, used to query logs. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWo">staticApiKeyWo</a></code> | <code>java.lang.String</code> | Nebius static API key with the OBSERVABILITY scope, used to query logs. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWoVersion">staticApiKeyWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for static_api_key_wo rotation. String length must be at least 1. |

---

##### `serviceAccountId`<sup>Required</sup> <a name="serviceAccountId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.serviceAccountId"></a>

```java
public java.lang.String getServiceAccountId();
```

- *Type:* java.lang.String

ID of the Nebius service account the account authenticates as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#service_account_id IntegrationNebiusCloudAccount#service_account_id}

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

The authentication method type. Valid values are `nebius_service_account`. Defaults to `"nebius_service_account"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#auth_type IntegrationNebiusCloudAccount#auth_type}

---

##### `privateKey`<sup>Optional</sup> <a name="privateKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKey"></a>

```java
public java.lang.String getPrivateKey();
```

- *Type:* java.lang.String

The private key of the authorized key pair, in PEM format.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `private_key_wo`. Prefer `private_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key IntegrationNebiusCloudAccount#private_key}

---

##### `privateKeyWo`<sup>Optional</sup> <a name="privateKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWo"></a>

```java
public java.lang.String getPrivateKeyWo();
```

- *Type:* java.lang.String

The private key of the authorized key pair, in PEM format.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo IntegrationNebiusCloudAccount#private_key_wo}

---

##### `privateKeyWoVersion`<sup>Optional</sup> <a name="privateKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWoVersion"></a>

```java
public java.lang.String getPrivateKeyWoVersion();
```

- *Type:* java.lang.String

Version trigger for private_key_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo_version IntegrationNebiusCloudAccount#private_key_wo_version}

---

##### `publicKeyId`<sup>Optional</sup> <a name="publicKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.publicKeyId"></a>

```java
public java.lang.String getPublicKeyId();
```

- *Type:* java.lang.String

ID of the public key half of the authorized key pair. Omitted when unset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#public_key_id IntegrationNebiusCloudAccount#public_key_id}

---

##### `staticApiKey`<sup>Optional</sup> <a name="staticApiKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKey"></a>

```java
public java.lang.String getStaticApiKey();
```

- *Type:* java.lang.String

Nebius static API key with the OBSERVABILITY scope, used to query logs.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `static_api_key_wo`. Prefer `static_api_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key IntegrationNebiusCloudAccount#static_api_key}

---

##### `staticApiKeyWo`<sup>Optional</sup> <a name="staticApiKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWo"></a>

```java
public java.lang.String getStaticApiKeyWo();
```

- *Type:* java.lang.String

Nebius static API key with the OBSERVABILITY scope, used to query logs.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo IntegrationNebiusCloudAccount#static_api_key_wo}

---

##### `staticApiKeyWoVersion`<sup>Optional</sup> <a name="staticApiKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWoVersion"></a>

```java
public java.lang.String getStaticApiKeyWoVersion();
```

- *Type:* java.lang.String

Version trigger for static_api_key_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo_version IntegrationNebiusCloudAccount#static_api_key_wo_version}

---

### IntegrationNebiusCloudAccountConfig <a name="IntegrationNebiusCloudAccountConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountConfig;

IntegrationNebiusCloudAccountConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationNebiusCloudAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationNebiusCloudAccountSettings)
//  .dataflows(IntegrationNebiusCloudAccountDataflows)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | Authentication configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | Settings configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | Data Datadog collects from Nebius Cloud, keyed by dataflow id. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.authentication"></a>

```java
public IntegrationNebiusCloudAccountAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

Authentication configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#authentication IntegrationNebiusCloudAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#name IntegrationNebiusCloudAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.settings"></a>

```java
public IntegrationNebiusCloudAccountSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

Settings configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dataflows"></a>

```java
public IntegrationNebiusCloudAccountDataflows getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

Data Datadog collects from Nebius Cloud, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#dataflows IntegrationNebiusCloudAccount#dataflows}

---

### IntegrationNebiusCloudAccountDataflows <a name="IntegrationNebiusCloudAccountDataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflows;

IntegrationNebiusCloudAccountDataflows.builder()
//  .nebiusCloudCostCollection(IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection)
//  .nebiusCloudLogs(IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs)
//  .nebiusCloudResources(IntegrationNebiusCloudAccountDataflowsNebiusCloudResources)
//  .nebiusCloudServiceQuotaCollection(IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudCostCollection">nebiusCloudCostCollection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a></code> | Cloud cost data read from a Nebius Object Storage bucket export and used by [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires a bucket holding your cost export and a Nebius access key pair that can read it; without both this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudLogs">nebiusCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a></code> | Logs from your Nebius tenant: Kubernetes control plane and audit logs, tenant-level audit events, compute serial console logs, cloud apps and AI inference logs, PostgreSQL logs, and MLflow logs, collected from the services named in `settings.enabled_services`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudResources">nebiusCloudResources</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a></code> | Metadata about resources in your Nebius tenant, such as compute instances and Kubernetes clusters. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudServiceQuotaCollection">nebiusCloudServiceQuotaCollection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a></code> | Usage metrics tracked against your Nebius service quotas, such as `nebius_cloud.servicequota.percentage_used` and `nebius_cloud.servicequota.limit`. |

---

##### `nebiusCloudCostCollection`<sup>Optional</sup> <a name="nebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudCostCollection"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection getNebiusCloudCostCollection();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

Cloud cost data read from a Nebius Object Storage bucket export and used by [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires a bucket holding your cost export and a Nebius access key pair that can read it; without both this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_cost_collection IntegrationNebiusCloudAccount#nebius_cloud_cost_collection}

---

##### `nebiusCloudLogs`<sup>Optional</sup> <a name="nebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudLogs"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs getNebiusCloudLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

Logs from your Nebius tenant: Kubernetes control plane and audit logs, tenant-level audit events, compute serial console logs, cloud apps and AI inference logs, PostgreSQL logs, and MLflow logs, collected from the services named in `settings.enabled_services`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_logs IntegrationNebiusCloudAccount#nebius_cloud_logs}

---

##### `nebiusCloudResources`<sup>Optional</sup> <a name="nebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudResources"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudResources getNebiusCloudResources();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

Metadata about resources in your Nebius tenant, such as compute instances and Kubernetes clusters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_resources IntegrationNebiusCloudAccount#nebius_cloud_resources}

---

##### `nebiusCloudServiceQuotaCollection`<sup>Optional</sup> <a name="nebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudServiceQuotaCollection"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection getNebiusCloudServiceQuotaCollection();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

Usage metrics tracked against your Nebius service quotas, such as `nebius_cloud.servicequota.percentage_used` and `nebius_cloud.servicequota.limit`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_service_quota_collection IntegrationNebiusCloudAccount#nebius_cloud_service_quota_collection}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection;

IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.builder()
//  .enabled(java.lang.Boolean|IResolvable)
//  .settings(IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. Absent when the dataflow has never been configured. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a></code> | Settings of the Cloud Cost Management dataflow. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data. Absent when the dataflow has never been configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.settings"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

Settings of the Cloud Cost Management dataflow.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings;

IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.builder()
//  .accessKeyId(java.lang.String)
//  .accessKeySecret(java.lang.String)
//  .accessKeySecretWo(java.lang.String)
//  .accessKeySecretWoVersion(java.lang.String)
//  .bucketName(java.lang.String)
//  .bucketPrefixPath(java.lang.String)
//  .bucketRegion(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeyId">accessKeyId</a></code> | <code>java.lang.String</code> | ID of the Nebius Object Storage access key used to read the cost export bucket. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecret">accessKeySecret</a></code> | <code>java.lang.String</code> | Secret access key for the access key ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWo">accessKeySecretWo</a></code> | <code>java.lang.String</code> | Secret access key for the access key ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWoVersion">accessKeySecretWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for access_key_secret_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketName">bucketName</a></code> | <code>java.lang.String</code> | Name of the Nebius Object Storage bucket holding the cost export. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketPrefixPath">bucketPrefixPath</a></code> | <code>java.lang.String</code> | Prefix path within the bucket that locates the cost export. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketRegion">bucketRegion</a></code> | <code>java.lang.String</code> | Region of the Nebius Object Storage bucket, such as `eu-north1`. |

---

##### `accessKeyId`<sup>Optional</sup> <a name="accessKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeyId"></a>

```java
public java.lang.String getAccessKeyId();
```

- *Type:* java.lang.String

ID of the Nebius Object Storage access key used to read the cost export bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_id IntegrationNebiusCloudAccount#access_key_id}

---

##### `accessKeySecret`<sup>Optional</sup> <a name="accessKeySecret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecret"></a>

```java
public java.lang.String getAccessKeySecret();
```

- *Type:* java.lang.String

Secret access key for the access key ID.

Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. Conflicts with `access_key_secret_wo`. Prefer `access_key_secret_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret IntegrationNebiusCloudAccount#access_key_secret}

---

##### `accessKeySecretWo`<sup>Optional</sup> <a name="accessKeySecretWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWo"></a>

```java
public java.lang.String getAccessKeySecretWo();
```

- *Type:* java.lang.String

Secret access key for the access key ID.

Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo IntegrationNebiusCloudAccount#access_key_secret_wo}

---

##### `accessKeySecretWoVersion`<sup>Optional</sup> <a name="accessKeySecretWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWoVersion"></a>

```java
public java.lang.String getAccessKeySecretWoVersion();
```

- *Type:* java.lang.String

Version trigger for access_key_secret_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo_version IntegrationNebiusCloudAccount#access_key_secret_wo_version}

---

##### `bucketName`<sup>Optional</sup> <a name="bucketName" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketName"></a>

```java
public java.lang.String getBucketName();
```

- *Type:* java.lang.String

Name of the Nebius Object Storage bucket holding the cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_name IntegrationNebiusCloudAccount#bucket_name}

---

##### `bucketPrefixPath`<sup>Optional</sup> <a name="bucketPrefixPath" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketPrefixPath"></a>

```java
public java.lang.String getBucketPrefixPath();
```

- *Type:* java.lang.String

Prefix path within the bucket that locates the cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_prefix_path IntegrationNebiusCloudAccount#bucket_prefix_path}

---

##### `bucketRegion`<sup>Optional</sup> <a name="bucketRegion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketRegion"></a>

```java
public java.lang.String getBucketRegion();
```

- *Type:* java.lang.String

Region of the Nebius Object Storage bucket, such as `eu-north1`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_region IntegrationNebiusCloudAccount#bucket_region}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs;

IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.builder()
//  .enabled(java.lang.Boolean|IResolvable)
//  .settings(IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects logs. Absent when no service is enabled. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a></code> | Settings of the logs dataflow. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects logs. Absent when no service is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

##### `settings`<sup>Optional</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.settings"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

Settings of the logs dataflow.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings;

IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.builder()
//  .enabledServices(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.property.enabledServices">enabledServices</a></code> | <code>java.util.List<java.lang.String></code> | Nebius log integrations collected, such as `nebius-cloud-compute` and `default`. Absent when no service is enabled. |

---

##### `enabledServices`<sup>Optional</sup> <a name="enabledServices" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.property.enabledServices"></a>

```java
public java.util.List<java.lang.String> getEnabledServices();
```

- *Type:* java.util.List<java.lang.String>

Nebius log integrations collected, such as `nebius-cloud-compute` and `default`. Absent when no service is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled_services IntegrationNebiusCloudAccount#enabled_services}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudResources <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources;

IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case collection runs when `authentication.public_key_id` is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection;

IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. Absent when the dataflow has never been configured. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data. Absent when the dataflow has never been configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

### IntegrationNebiusCloudAccountSettings <a name="IntegrationNebiusCloudAccountSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountSettings;

IntegrationNebiusCloudAccountSettings.builder()
    .tenantId(java.lang.String)
//  .accountTags(java.util.List<java.lang.String>)
//  .metricsConfig(IntegrationNebiusCloudAccountSettingsMetricsConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.tenantId">tenantId</a></code> | <code>java.lang.String</code> | ID of the Nebius tenant being monitored. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.accountTags">accountTags</a></code> | <code>java.util.List<java.lang.String></code> | Tags applied to all data collected from this Nebius Cloud account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.metricsConfig">metricsConfig</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a></code> | Metric collection settings configured on the Nebius Cloud integration account. Absent or empty when no filters are configured. |

---

##### `tenantId`<sup>Required</sup> <a name="tenantId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.tenantId"></a>

```java
public java.lang.String getTenantId();
```

- *Type:* java.lang.String

ID of the Nebius tenant being monitored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#tenant_id IntegrationNebiusCloudAccount#tenant_id}

---

##### `accountTags`<sup>Optional</sup> <a name="accountTags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.accountTags"></a>

```java
public java.util.List<java.lang.String> getAccountTags();
```

- *Type:* java.util.List<java.lang.String>

Tags applied to all data collected from this Nebius Cloud account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#account_tags IntegrationNebiusCloudAccount#account_tags}

---

##### `metricsConfig`<sup>Optional</sup> <a name="metricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.metricsConfig"></a>

```java
public IntegrationNebiusCloudAccountSettingsMetricsConfig getMetricsConfig();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

Metric collection settings configured on the Nebius Cloud integration account. Absent or empty when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#metrics_config IntegrationNebiusCloudAccount#metrics_config}

---

### IntegrationNebiusCloudAccountSettingsMetricsConfig <a name="IntegrationNebiusCloudAccountSettingsMetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountSettingsMetricsConfig;

IntegrationNebiusCloudAccountSettingsMetricsConfig.builder()
//  .clusterFilters(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.property.clusterFilters">clusterFilters</a></code> | <code>java.util.List<java.lang.String></code> | Tag-filter rules limiting metric collection to matching Kubernetes clusters. |

---

##### `clusterFilters`<sup>Optional</sup> <a name="clusterFilters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.property.clusterFilters"></a>

```java
public java.util.List<java.lang.String> getClusterFilters();
```

- *Type:* java.util.List<java.lang.String>

Tag-filter rules limiting metric collection to matching Kubernetes clusters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#cluster_filters IntegrationNebiusCloudAccount#cluster_filters}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference <a name="IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference;

new IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKey">resetPrivateKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWo">resetPrivateKeyWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWoVersion">resetPrivateKeyWoVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPublicKeyId">resetPublicKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKey">resetStaticApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWo">resetStaticApiKeyWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWoVersion">resetStaticApiKeyWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetAuthType"></a>

```java
public void resetAuthType()
```

##### `resetPrivateKey` <a name="resetPrivateKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKey"></a>

```java
public void resetPrivateKey()
```

##### `resetPrivateKeyWo` <a name="resetPrivateKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWo"></a>

```java
public void resetPrivateKeyWo()
```

##### `resetPrivateKeyWoVersion` <a name="resetPrivateKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWoVersion"></a>

```java
public void resetPrivateKeyWoVersion()
```

##### `resetPublicKeyId` <a name="resetPublicKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPublicKeyId"></a>

```java
public void resetPublicKeyId()
```

##### `resetStaticApiKey` <a name="resetStaticApiKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKey"></a>

```java
public void resetStaticApiKey()
```

##### `resetStaticApiKeyWo` <a name="resetStaticApiKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWo"></a>

```java
public void resetStaticApiKeyWo()
```

##### `resetStaticApiKeyWoVersion` <a name="resetStaticApiKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWoVersion"></a>

```java
public void resetStaticApiKeyWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyInput">privateKeyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoInput">privateKeyWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersionInput">privateKeyWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyIdInput">publicKeyIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountIdInput">serviceAccountIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyInput">staticApiKeyInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoInput">staticApiKeyWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersionInput">staticApiKeyWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authType">authType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKey">privateKey</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWo">privateKeyWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersion">privateKeyWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyId">publicKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountId">serviceAccountId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKey">staticApiKey</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWo">staticApiKeyWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersion">staticApiKeyWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authTypeInput"></a>

```java
public java.lang.String getAuthTypeInput();
```

- *Type:* java.lang.String

---

##### `privateKeyInput`<sup>Optional</sup> <a name="privateKeyInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyInput"></a>

```java
public java.lang.String getPrivateKeyInput();
```

- *Type:* java.lang.String

---

##### `privateKeyWoInput`<sup>Optional</sup> <a name="privateKeyWoInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoInput"></a>

```java
public java.lang.String getPrivateKeyWoInput();
```

- *Type:* java.lang.String

---

##### `privateKeyWoVersionInput`<sup>Optional</sup> <a name="privateKeyWoVersionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersionInput"></a>

```java
public java.lang.String getPrivateKeyWoVersionInput();
```

- *Type:* java.lang.String

---

##### `publicKeyIdInput`<sup>Optional</sup> <a name="publicKeyIdInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyIdInput"></a>

```java
public java.lang.String getPublicKeyIdInput();
```

- *Type:* java.lang.String

---

##### `serviceAccountIdInput`<sup>Optional</sup> <a name="serviceAccountIdInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountIdInput"></a>

```java
public java.lang.String getServiceAccountIdInput();
```

- *Type:* java.lang.String

---

##### `staticApiKeyInput`<sup>Optional</sup> <a name="staticApiKeyInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyInput"></a>

```java
public java.lang.String getStaticApiKeyInput();
```

- *Type:* java.lang.String

---

##### `staticApiKeyWoInput`<sup>Optional</sup> <a name="staticApiKeyWoInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoInput"></a>

```java
public java.lang.String getStaticApiKeyWoInput();
```

- *Type:* java.lang.String

---

##### `staticApiKeyWoVersionInput`<sup>Optional</sup> <a name="staticApiKeyWoVersionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersionInput"></a>

```java
public java.lang.String getStaticApiKeyWoVersionInput();
```

- *Type:* java.lang.String

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

---

##### `privateKey`<sup>Required</sup> <a name="privateKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKey"></a>

```java
public java.lang.String getPrivateKey();
```

- *Type:* java.lang.String

---

##### ~~`privateKeyWo`~~<sup>Required</sup> <a name="privateKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getPrivateKeyWo();
```

- *Type:* java.lang.String

---

##### `privateKeyWoVersion`<sup>Required</sup> <a name="privateKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersion"></a>

```java
public java.lang.String getPrivateKeyWoVersion();
```

- *Type:* java.lang.String

---

##### `publicKeyId`<sup>Required</sup> <a name="publicKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyId"></a>

```java
public java.lang.String getPublicKeyId();
```

- *Type:* java.lang.String

---

##### `serviceAccountId`<sup>Required</sup> <a name="serviceAccountId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountId"></a>

```java
public java.lang.String getServiceAccountId();
```

- *Type:* java.lang.String

---

##### `staticApiKey`<sup>Required</sup> <a name="staticApiKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKey"></a>

```java
public java.lang.String getStaticApiKey();
```

- *Type:* java.lang.String

---

##### ~~`staticApiKeyWo`~~<sup>Required</sup> <a name="staticApiKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getStaticApiKeyWo();
```

- *Type:* java.lang.String

---

##### `staticApiKeyWoVersion`<sup>Required</sup> <a name="staticApiKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersion"></a>

```java
public java.lang.String getStaticApiKeyWoVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

---


### IntegrationNebiusCloudAccountAuthenticationOutputReference <a name="IntegrationNebiusCloudAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountAuthenticationOutputReference;

new IntegrationNebiusCloudAccountAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth">putNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resetNebiusCloudIntegrationAccountServiceAccountAuth">resetNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putNebiusCloudIntegrationAccountServiceAccountAuth` <a name="putNebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth"></a>

```java
public void putNebiusCloudIntegrationAccountServiceAccountAuth(IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

---

##### `resetNebiusCloudIntegrationAccountServiceAccountAuth` <a name="resetNebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resetNebiusCloudIntegrationAccountServiceAccountAuth"></a>

```java
public void resetNebiusCloudIntegrationAccountServiceAccountAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuth">nebiusCloudIntegrationAccountServiceAccountAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuthInput">nebiusCloudIntegrationAccountServiceAccountAuthInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `nebiusCloudIntegrationAccountServiceAccountAuth`<sup>Required</sup> <a name="nebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuth"></a>

```java
public IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference getNebiusCloudIntegrationAccountServiceAccountAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference</a>

---

##### `nebiusCloudIntegrationAccountServiceAccountAuthInput`<sup>Optional</sup> <a name="nebiusCloudIntegrationAccountServiceAccountAuthInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuthInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth getNebiusCloudIntegrationAccountServiceAccountAuthInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference;

new IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetSettings">resetSettings</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings"></a>

```java
public void putSettings(IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

---

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```

##### `resetSettings` <a name="resetSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetSettings"></a>

```java
public void resetSettings()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settings"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settingsInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference;

new IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeyId">resetAccessKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecret">resetAccessKeySecret</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWo">resetAccessKeySecretWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWoVersion">resetAccessKeySecretWoVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketName">resetBucketName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketPrefixPath">resetBucketPrefixPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketRegion">resetBucketRegion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAccessKeyId` <a name="resetAccessKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeyId"></a>

```java
public void resetAccessKeyId()
```

##### `resetAccessKeySecret` <a name="resetAccessKeySecret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecret"></a>

```java
public void resetAccessKeySecret()
```

##### `resetAccessKeySecretWo` <a name="resetAccessKeySecretWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWo"></a>

```java
public void resetAccessKeySecretWo()
```

##### `resetAccessKeySecretWoVersion` <a name="resetAccessKeySecretWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWoVersion"></a>

```java
public void resetAccessKeySecretWoVersion()
```

##### `resetBucketName` <a name="resetBucketName" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketName"></a>

```java
public void resetBucketName()
```

##### `resetBucketPrefixPath` <a name="resetBucketPrefixPath" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketPrefixPath"></a>

```java
public void resetBucketPrefixPath()
```

##### `resetBucketRegion` <a name="resetBucketRegion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketRegion"></a>

```java
public void resetBucketRegion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyIdInput">accessKeyIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretInput">accessKeySecretInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoInput">accessKeySecretWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersionInput">accessKeySecretWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketNameInput">bucketNameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPathInput">bucketPrefixPathInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegionInput">bucketRegionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyId">accessKeyId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecret">accessKeySecret</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWo">accessKeySecretWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersion">accessKeySecretWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketName">bucketName</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPath">bucketPrefixPath</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegion">bucketRegion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `accessKeyIdInput`<sup>Optional</sup> <a name="accessKeyIdInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyIdInput"></a>

```java
public java.lang.String getAccessKeyIdInput();
```

- *Type:* java.lang.String

---

##### `accessKeySecretInput`<sup>Optional</sup> <a name="accessKeySecretInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretInput"></a>

```java
public java.lang.String getAccessKeySecretInput();
```

- *Type:* java.lang.String

---

##### `accessKeySecretWoInput`<sup>Optional</sup> <a name="accessKeySecretWoInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoInput"></a>

```java
public java.lang.String getAccessKeySecretWoInput();
```

- *Type:* java.lang.String

---

##### `accessKeySecretWoVersionInput`<sup>Optional</sup> <a name="accessKeySecretWoVersionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersionInput"></a>

```java
public java.lang.String getAccessKeySecretWoVersionInput();
```

- *Type:* java.lang.String

---

##### `bucketNameInput`<sup>Optional</sup> <a name="bucketNameInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketNameInput"></a>

```java
public java.lang.String getBucketNameInput();
```

- *Type:* java.lang.String

---

##### `bucketPrefixPathInput`<sup>Optional</sup> <a name="bucketPrefixPathInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPathInput"></a>

```java
public java.lang.String getBucketPrefixPathInput();
```

- *Type:* java.lang.String

---

##### `bucketRegionInput`<sup>Optional</sup> <a name="bucketRegionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegionInput"></a>

```java
public java.lang.String getBucketRegionInput();
```

- *Type:* java.lang.String

---

##### `accessKeyId`<sup>Required</sup> <a name="accessKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyId"></a>

```java
public java.lang.String getAccessKeyId();
```

- *Type:* java.lang.String

---

##### `accessKeySecret`<sup>Required</sup> <a name="accessKeySecret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecret"></a>

```java
public java.lang.String getAccessKeySecret();
```

- *Type:* java.lang.String

---

##### ~~`accessKeySecretWo`~~<sup>Required</sup> <a name="accessKeySecretWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getAccessKeySecretWo();
```

- *Type:* java.lang.String

---

##### `accessKeySecretWoVersion`<sup>Required</sup> <a name="accessKeySecretWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersion"></a>

```java
public java.lang.String getAccessKeySecretWoVersion();
```

- *Type:* java.lang.String

---

##### `bucketName`<sup>Required</sup> <a name="bucketName" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketName"></a>

```java
public java.lang.String getBucketName();
```

- *Type:* java.lang.String

---

##### `bucketPrefixPath`<sup>Required</sup> <a name="bucketPrefixPath" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPath"></a>

```java
public java.lang.String getBucketPrefixPath();
```

- *Type:* java.lang.String

---

##### `bucketRegion`<sup>Required</sup> <a name="bucketRegion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegion"></a>

```java
public java.lang.String getBucketRegion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference;

new IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetSettings">resetSettings</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings"></a>

```java
public void putSettings(IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

---

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```

##### `resetSettings` <a name="resetSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetSettings"></a>

```java
public void resetSettings()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settings"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settingsInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference;

new IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resetEnabledServices">resetEnabledServices</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabledServices` <a name="resetEnabledServices" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resetEnabledServices"></a>

```java
public void resetEnabledServices()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServicesInput">enabledServicesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServices">enabledServices</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabledServicesInput`<sup>Optional</sup> <a name="enabledServicesInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServicesInput"></a>

```java
public java.util.List<java.lang.String> getEnabledServicesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `enabledServices`<sup>Required</sup> <a name="enabledServices" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServices"></a>

```java
public java.util.List<java.lang.String> getEnabledServices();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference;

new IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudResources getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference;

new IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

---


### IntegrationNebiusCloudAccountDataflowsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountDataflowsOutputReference;

new IntegrationNebiusCloudAccountDataflowsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection">putNebiusCloudCostCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs">putNebiusCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources">putNebiusCloudResources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection">putNebiusCloudServiceQuotaCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudCostCollection">resetNebiusCloudCostCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudLogs">resetNebiusCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudResources">resetNebiusCloudResources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudServiceQuotaCollection">resetNebiusCloudServiceQuotaCollection</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putNebiusCloudCostCollection` <a name="putNebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection"></a>

```java
public void putNebiusCloudCostCollection(IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

---

##### `putNebiusCloudLogs` <a name="putNebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs"></a>

```java
public void putNebiusCloudLogs(IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

---

##### `putNebiusCloudResources` <a name="putNebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources"></a>

```java
public void putNebiusCloudResources(IntegrationNebiusCloudAccountDataflowsNebiusCloudResources value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

---

##### `putNebiusCloudServiceQuotaCollection` <a name="putNebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection"></a>

```java
public void putNebiusCloudServiceQuotaCollection(IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

---

##### `resetNebiusCloudCostCollection` <a name="resetNebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudCostCollection"></a>

```java
public void resetNebiusCloudCostCollection()
```

##### `resetNebiusCloudLogs` <a name="resetNebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudLogs"></a>

```java
public void resetNebiusCloudLogs()
```

##### `resetNebiusCloudResources` <a name="resetNebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudResources"></a>

```java
public void resetNebiusCloudResources()
```

##### `resetNebiusCloudServiceQuotaCollection` <a name="resetNebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudServiceQuotaCollection"></a>

```java
public void resetNebiusCloudServiceQuotaCollection()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollection">nebiusCloudCostCollection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogs">nebiusCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResources">nebiusCloudResources</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollection">nebiusCloudServiceQuotaCollection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollectionInput">nebiusCloudCostCollectionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogsInput">nebiusCloudLogsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResourcesInput">nebiusCloudResourcesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollectionInput">nebiusCloudServiceQuotaCollectionInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `nebiusCloudCostCollection`<sup>Required</sup> <a name="nebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollection"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference getNebiusCloudCostCollection();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference</a>

---

##### `nebiusCloudLogs`<sup>Required</sup> <a name="nebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogs"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference getNebiusCloudLogs();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference</a>

---

##### `nebiusCloudResources`<sup>Required</sup> <a name="nebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResources"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference getNebiusCloudResources();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference</a>

---

##### `nebiusCloudServiceQuotaCollection`<sup>Required</sup> <a name="nebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollection"></a>

```java
public IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference getNebiusCloudServiceQuotaCollection();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference</a>

---

##### `nebiusCloudCostCollectionInput`<sup>Optional</sup> <a name="nebiusCloudCostCollectionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollectionInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection getNebiusCloudCostCollectionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

---

##### `nebiusCloudLogsInput`<sup>Optional</sup> <a name="nebiusCloudLogsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogsInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs getNebiusCloudLogsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

---

##### `nebiusCloudResourcesInput`<sup>Optional</sup> <a name="nebiusCloudResourcesInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResourcesInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudResources getNebiusCloudResourcesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

---

##### `nebiusCloudServiceQuotaCollectionInput`<sup>Optional</sup> <a name="nebiusCloudServiceQuotaCollectionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollectionInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection getNebiusCloudServiceQuotaCollectionInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountDataflows getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

---


### IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference <a name="IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference;

new IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resetClusterFilters">resetClusterFilters</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetClusterFilters` <a name="resetClusterFilters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resetClusterFilters"></a>

```java
public void resetClusterFilters()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFiltersInput">clusterFiltersInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFilters">clusterFilters</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `clusterFiltersInput`<sup>Optional</sup> <a name="clusterFiltersInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFiltersInput"></a>

```java
public java.util.List<java.lang.String> getClusterFiltersInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `clusterFilters`<sup>Required</sup> <a name="clusterFilters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFilters"></a>

```java
public java.util.List<java.lang.String> getClusterFilters();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountSettingsMetricsConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

---


### IntegrationNebiusCloudAccountSettingsOutputReference <a name="IntegrationNebiusCloudAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_nebius_cloud_account.IntegrationNebiusCloudAccountSettingsOutputReference;

new IntegrationNebiusCloudAccountSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig">putMetricsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetAccountTags">resetAccountTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetMetricsConfig">resetMetricsConfig</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putMetricsConfig` <a name="putMetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig"></a>

```java
public void putMetricsConfig(IntegrationNebiusCloudAccountSettingsMetricsConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

---

##### `resetAccountTags` <a name="resetAccountTags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetAccountTags"></a>

```java
public void resetAccountTags()
```

##### `resetMetricsConfig` <a name="resetMetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetMetricsConfig"></a>

```java
public void resetMetricsConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfig">metricsConfig</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference">IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTagsInput">accountTagsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfigInput">metricsConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantIdInput">tenantIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTags">accountTags</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantId">tenantId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `metricsConfig`<sup>Required</sup> <a name="metricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfig"></a>

```java
public IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference getMetricsConfig();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference">IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference</a>

---

##### `accountTagsInput`<sup>Optional</sup> <a name="accountTagsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTagsInput"></a>

```java
public java.util.List<java.lang.String> getAccountTagsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `metricsConfigInput`<sup>Optional</sup> <a name="metricsConfigInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfigInput"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountSettingsMetricsConfig getMetricsConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

---

##### `tenantIdInput`<sup>Optional</sup> <a name="tenantIdInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantIdInput"></a>

```java
public java.lang.String getTenantIdInput();
```

- *Type:* java.lang.String

---

##### `accountTags`<sup>Required</sup> <a name="accountTags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTags"></a>

```java
public java.util.List<java.lang.String> getAccountTags();
```

- *Type:* java.util.List<java.lang.String>

---

##### `tenantId`<sup>Required</sup> <a name="tenantId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantId"></a>

```java
public java.lang.String getTenantId();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationNebiusCloudAccountSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

---



