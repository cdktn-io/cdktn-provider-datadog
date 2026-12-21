# `integrationOpenaiModelInferenceAccount` Submodule <a name="`integrationOpenaiModelInferenceAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiModelInferenceAccount <a name="IntegrationOpenaiModelInferenceAccount" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account datadog_integration_openai_model_inference_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccount;

IntegrationOpenaiModelInferenceAccount.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationOpenaiModelInferenceAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationOpenaiModelInferenceAccountSettings)
//  .dataflows(IntegrationOpenaiModelInferenceAccountDataflows)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | Authentication configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | Settings configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.authentication"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

Authentication configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#authentication IntegrationOpenaiModelInferenceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#name IntegrationOpenaiModelInferenceAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.settings"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

Settings configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#settings IntegrationOpenaiModelInferenceAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.dataflows"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#dataflows IntegrationOpenaiModelInferenceAccount#dataflows}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication">putAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows">putDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings">putSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetDataflows">resetDataflows</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putAuthentication` <a name="putAuthentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication"></a>

```java
public void putAuthentication(IntegrationOpenaiModelInferenceAccountAuthentication value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---

##### `putDataflows` <a name="putDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows"></a>

```java
public void putDataflows(IntegrationOpenaiModelInferenceAccountDataflows value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---

##### `putSettings` <a name="putSettings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings"></a>

```java
public void putSettings(IntegrationOpenaiModelInferenceAccountSettings value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---

##### `resetDataflows` <a name="resetDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetDataflows"></a>

```java
public void resetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccount;

IntegrationOpenaiModelInferenceAccount.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccount;

IntegrationOpenaiModelInferenceAccount.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccount;

IntegrationOpenaiModelInferenceAccount.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccount;

IntegrationOpenaiModelInferenceAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),IntegrationOpenaiModelInferenceAccount.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the IntegrationOpenaiModelInferenceAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing IntegrationOpenaiModelInferenceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiModelInferenceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference">IntegrationOpenaiModelInferenceAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authenticationInput">authenticationInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflowsInput">dataflowsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settingsInput">settingsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authentication"></a>

```java
public IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference</a>

---

##### `dataflows`<sup>Required</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflows"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOutputReference getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settings"></a>

```java
public IntegrationOpenaiModelInferenceAccountSettingsOutputReference getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference">IntegrationOpenaiModelInferenceAccountSettingsOutputReference</a>

---

##### `authenticationInput`<sup>Optional</sup> <a name="authenticationInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authenticationInput"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountAuthentication getAuthenticationInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---

##### `dataflowsInput`<sup>Optional</sup> <a name="dataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflowsInput"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflows getDataflowsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `settingsInput`<sup>Optional</sup> <a name="settingsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settingsInput"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountSettings getSettingsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiModelInferenceAccountAuthentication <a name="IntegrationOpenaiModelInferenceAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountAuthentication;

IntegrationOpenaiModelInferenceAccountAuthentication.builder()
//  .openAiModelInferenceIntegrationAccountBearerTokenAuth(IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.property.openAiModelInferenceIntegrationAccountBearerTokenAuth">openAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `openAiModelInferenceIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="openAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.property.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth getOpenAiModelInferenceIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#open_ai_model_inference_integration_account_bearer_token_auth IntegrationOpenaiModelInferenceAccount#open_ai_model_inference_integration_account_bearer_token_auth}

---

### IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth;

IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.builder()
//  .authType(java.lang.String)
//  .token(java.lang.String)
//  .tokenWo(java.lang.String)
//  .tokenWoVersion(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.authType">authType</a></code> | <code>java.lang.String</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.token">token</a></code> | <code>java.lang.String</code> | A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `authType`<sup>Optional</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#auth_type IntegrationOpenaiModelInferenceAccount#auth_type}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token IntegrationOpenaiModelInferenceAccount#token}

---

##### `tokenWo`<sup>Optional</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo IntegrationOpenaiModelInferenceAccount#token_wo}

---

##### `tokenWoVersion`<sup>Optional</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo_version IntegrationOpenaiModelInferenceAccount#token_wo_version}

---

### IntegrationOpenaiModelInferenceAccountConfig <a name="IntegrationOpenaiModelInferenceAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountConfig;

IntegrationOpenaiModelInferenceAccountConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .authentication(IntegrationOpenaiModelInferenceAccountAuthentication)
    .name(java.lang.String)
    .settings(IntegrationOpenaiModelInferenceAccountSettings)
//  .dataflows(IntegrationOpenaiModelInferenceAccountDataflows)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.authentication">authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | Authentication configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.settings">settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | Settings configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dataflows">dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `authentication`<sup>Required</sup> <a name="authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.authentication"></a>

```java
public IntegrationOpenaiModelInferenceAccountAuthentication getAuthentication();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

Authentication configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#authentication IntegrationOpenaiModelInferenceAccount#authentication}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#name IntegrationOpenaiModelInferenceAccount#name}

---

##### `settings`<sup>Required</sup> <a name="settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.settings"></a>

```java
public IntegrationOpenaiModelInferenceAccountSettings getSettings();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

Settings configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#settings IntegrationOpenaiModelInferenceAccount#settings}

---

##### `dataflows`<sup>Optional</sup> <a name="dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dataflows"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflows getDataflows();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#dataflows IntegrationOpenaiModelInferenceAccount#dataflows}

---

### IntegrationOpenaiModelInferenceAccountDataflows <a name="IntegrationOpenaiModelInferenceAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflows;

IntegrationOpenaiModelInferenceAccountDataflows.builder()
//  .openaiLlmCompletions(IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions)
//  .openaiProjectCloudCostData(IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiLlmCompletions">openaiLlmCompletions</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/). |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiProjectCloudCostData">openaiProjectCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). |

---

##### `openaiLlmCompletions`<sup>Optional</sup> <a name="openaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiLlmCompletions"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions getOpenaiLlmCompletions();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_llm_completions IntegrationOpenaiModelInferenceAccount#openai_llm_completions}

---

##### `openaiProjectCloudCostData`<sup>Optional</sup> <a name="openaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiProjectCloudCostData"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData getOpenaiProjectCloudCostData();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_project_cloud_cost_data IntegrationOpenaiModelInferenceAccount#openai_project_cloud_cost_data}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions;

IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus;

IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus.builder()
    .build();
```


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData;

IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.builder()
//  .enabled(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `enabled`<sup>Optional</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus;

IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus.builder()
    .build();
```


### IntegrationOpenaiModelInferenceAccountSettings <a name="IntegrationOpenaiModelInferenceAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountSettings;

IntegrationOpenaiModelInferenceAccountSettings.builder()
//  .customTags(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.property.customTags">customTags</a></code> | <code>java.lang.String</code> | Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`. |

---

##### `customTags`<sup>Optional</sup> <a name="customTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.property.customTags"></a>

```java
public java.lang.String getCustomTags();
```

- *Type:* java.lang.String

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#custom_tags IntegrationOpenaiModelInferenceAccount#custom_tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference;

new IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">resetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetToken">resetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">resetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">resetTokenWoVersion</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetAuthType` <a name="resetAuthType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```java
public void resetAuthType()
```

##### `resetToken` <a name="resetToken" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```java
public void resetToken()
```

##### `resetTokenWo` <a name="resetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```java
public void resetTokenWo()
```

##### `resetTokenWoVersion` <a name="resetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```java
public void resetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">authTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">tokenInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">tokenWoInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">tokenWoVersionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authType">authType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.token">token</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">tokenWo</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">tokenWoVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `authTypeInput`<sup>Optional</sup> <a name="authTypeInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```java
public java.lang.String getAuthTypeInput();
```

- *Type:* java.lang.String

---

##### `tokenInput`<sup>Optional</sup> <a name="tokenInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```java
public java.lang.String getTokenInput();
```

- *Type:* java.lang.String

---

##### `tokenWoInput`<sup>Optional</sup> <a name="tokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```java
public java.lang.String getTokenWoInput();
```

- *Type:* java.lang.String

---

##### `tokenWoVersionInput`<sup>Optional</sup> <a name="tokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```java
public java.lang.String getTokenWoVersionInput();
```

- *Type:* java.lang.String

---

##### `authType`<sup>Required</sup> <a name="authType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```java
public java.lang.String getAuthType();
```

- *Type:* java.lang.String

---

##### `token`<sup>Required</sup> <a name="token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```java
public java.lang.String getToken();
```

- *Type:* java.lang.String

---

##### ~~`tokenWo`~~<sup>Required</sup> <a name="tokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```java
public java.lang.String getTokenWo();
```

- *Type:* java.lang.String

---

##### `tokenWoVersion`<sup>Required</sup> <a name="tokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```java
public java.lang.String getTokenWoVersion();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference;

new IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth">putOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth">resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenAiModelInferenceIntegrationAccountBearerTokenAuth` <a name="putOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```java
public void putOpenAiModelInferenceIntegrationAccountBearerTokenAuth(IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---

##### `resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth` <a name="resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```java
public void resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuth">openAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuthInput">openAiModelInferenceIntegrationAccountBearerTokenAuthInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openAiModelInferenceIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="openAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```java
public IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference getOpenAiModelInferenceIntegrationAccountBearerTokenAuth();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `openAiModelInferenceIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="openAiModelInferenceIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuthInput"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth getOpenAiModelInferenceIntegrationAccountBearerTokenAuthInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountAuthentication getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.status"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resetEnabled">resetEnabled</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetEnabled` <a name="resetEnabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resetEnabled"></a>

```java
public void resetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.status">status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `status`<sup>Required</sup> <a name="status" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.status"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference getStatus();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference</a>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.health">health</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.message">message</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.updatedAt">updatedAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `health`<sup>Required</sup> <a name="health" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.health"></a>

```java
public java.lang.String getHealth();
```

- *Type:* java.lang.String

---

##### `message`<sup>Required</sup> <a name="message" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.message"></a>

```java
public java.lang.String getMessage();
```

- *Type:* java.lang.String

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.updatedAt"></a>

```java
public java.lang.String getUpdatedAt();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.internalValue"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus getInternalValue();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference;

new IntegrationOpenaiModelInferenceAccountDataflowsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions">putOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData">putOpenaiProjectCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiLlmCompletions">resetOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiProjectCloudCostData">resetOpenaiProjectCloudCostData</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putOpenaiLlmCompletions` <a name="putOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions"></a>

```java
public void putOpenaiLlmCompletions(IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---

##### `putOpenaiProjectCloudCostData` <a name="putOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData"></a>

```java
public void putOpenaiProjectCloudCostData(IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---

##### `resetOpenaiLlmCompletions` <a name="resetOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiLlmCompletions"></a>

```java
public void resetOpenaiLlmCompletions()
```

##### `resetOpenaiProjectCloudCostData` <a name="resetOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiProjectCloudCostData"></a>

```java
public void resetOpenaiProjectCloudCostData()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletions">openaiLlmCompletions</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostData">openaiProjectCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletionsInput">openaiLlmCompletionsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostDataInput">openaiProjectCloudCostDataInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `openaiLlmCompletions`<sup>Required</sup> <a name="openaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletions"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference getOpenaiLlmCompletions();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference</a>

---

##### `openaiProjectCloudCostData`<sup>Required</sup> <a name="openaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostData"></a>

```java
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference getOpenaiProjectCloudCostData();
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference</a>

---

##### `openaiLlmCompletionsInput`<sup>Optional</sup> <a name="openaiLlmCompletionsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletionsInput"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions getOpenaiLlmCompletionsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---

##### `openaiProjectCloudCostDataInput`<sup>Optional</sup> <a name="openaiProjectCloudCostDataInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostDataInput"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData getOpenaiProjectCloudCostDataInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflows getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---


### IntegrationOpenaiModelInferenceAccountSettingsOutputReference <a name="IntegrationOpenaiModelInferenceAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.integration_openai_model_inference_account.IntegrationOpenaiModelInferenceAccountSettingsOutputReference;

new IntegrationOpenaiModelInferenceAccountSettingsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resetCustomTags">resetCustomTags</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetCustomTags` <a name="resetCustomTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resetCustomTags"></a>

```java
public void resetCustomTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTagsInput">customTagsInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTags">customTags</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `customTagsInput`<sup>Optional</sup> <a name="customTagsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTagsInput"></a>

```java
public java.lang.String getCustomTagsInput();
```

- *Type:* java.lang.String

---

##### `customTags`<sup>Required</sup> <a name="customTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTags"></a>

```java
public java.lang.String getCustomTags();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.internalValue"></a>

```java
public IResolvable|IntegrationOpenaiModelInferenceAccountSettings getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---



