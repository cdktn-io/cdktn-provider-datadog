# `aiGatewayProvider` Submodule <a name="`aiGatewayProvider` Submodule" id="@cdktn/provider-datadog.aiGatewayProvider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayProvider <a name="AiGatewayProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider | datadog_ai_gateway_provider}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_provider.AiGatewayProvider;

AiGatewayProvider.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .knownProvider(java.lang.String)
    .name(java.lang.String)
    .slug(java.lang.String)
//  .costMultiplier(java.lang.Number)
//  .integrationAccountId(java.lang.String)
//  .integrationConfig(AiGatewayProviderIntegrationConfig)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.knownProvider">knownProvider</a></code> | <code>java.lang.String</code> | Provider implementation. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.slug">slug</a></code> | <code>java.lang.String</code> | Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.costMultiplier">costMultiplier</a></code> | <code>java.lang.Number</code> | Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.integrationAccountId">integrationAccountId</a></code> | <code>java.lang.String</code> | ID of the integration account that holds the vendor credentials. Changing it forces a new provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.integrationConfig">integrationConfig</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | Provider-specific integration settings. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `knownProvider`<sup>Required</sup> <a name="knownProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.knownProvider"></a>

- *Type:* java.lang.String

Provider implementation.

Use `custom` for an OpenAI-compatible endpoint. Changing it forces a new provider. Valid values are `custom`, `anthropic`, `openai`, `azure_openai`, `bedrock`, `gemini`, `baseten`, `fireworks`, `together`, `typesafe`, `azure_foundry`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#known_provider | AiGatewayProvider#known_provider}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Human-readable name of the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#name | AiGatewayProvider#name}

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.slug"></a>

- *Type:* java.lang.String

Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#slug | AiGatewayProvider#slug}

---

##### `costMultiplier`<sup>Optional</sup> <a name="costMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.costMultiplier"></a>

- *Type:* java.lang.Number

Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#cost_multiplier | AiGatewayProvider#cost_multiplier}

---

##### `integrationAccountId`<sup>Optional</sup> <a name="integrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.integrationAccountId"></a>

- *Type:* java.lang.String

ID of the integration account that holds the vendor credentials. Changing it forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_account_id | AiGatewayProvider#integration_account_id}

---

##### `integrationConfig`<sup>Optional</sup> <a name="integrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.integrationConfig"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

Provider-specific integration settings.

The API returns this block for every `custom` provider, so it is computed when unset. Changing any field forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_config | AiGatewayProvider#integration_config}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig">putIntegrationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetCostMultiplier">resetCostMultiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationAccountId">resetIntegrationAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationConfig">resetIntegrationConfig</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putIntegrationConfig` <a name="putIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig"></a>

```java
public void putIntegrationConfig(AiGatewayProviderIntegrationConfig value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---

##### `resetCostMultiplier` <a name="resetCostMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetCostMultiplier"></a>

```java
public void resetCostMultiplier()
```

##### `resetIntegrationAccountId` <a name="resetIntegrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationAccountId"></a>

```java
public void resetIntegrationAccountId()
```

##### `resetIntegrationConfig` <a name="resetIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationConfig"></a>

```java
public void resetIntegrationConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_provider.AiGatewayProvider;

AiGatewayProvider.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_provider.AiGatewayProvider;

AiGatewayProvider.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_provider.AiGatewayProvider;

AiGatewayProvider.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_provider.AiGatewayProvider;

AiGatewayProvider.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),AiGatewayProvider.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the AiGatewayProvider to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing AiGatewayProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfig">integrationConfig</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference">AiGatewayProviderIntegrationConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplierInput">costMultiplierInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountIdInput">integrationAccountIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfigInput">integrationConfigInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProviderInput">knownProviderInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slugInput">slugInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplier">costMultiplier</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountId">integrationAccountId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProvider">knownProvider</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slug">slug</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `integrationConfig`<sup>Required</sup> <a name="integrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfig"></a>

```java
public AiGatewayProviderIntegrationConfigOutputReference getIntegrationConfig();
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference">AiGatewayProviderIntegrationConfigOutputReference</a>

---

##### `costMultiplierInput`<sup>Optional</sup> <a name="costMultiplierInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplierInput"></a>

```java
public java.lang.Number getCostMultiplierInput();
```

- *Type:* java.lang.Number

---

##### `integrationAccountIdInput`<sup>Optional</sup> <a name="integrationAccountIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountIdInput"></a>

```java
public java.lang.String getIntegrationAccountIdInput();
```

- *Type:* java.lang.String

---

##### `integrationConfigInput`<sup>Optional</sup> <a name="integrationConfigInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfigInput"></a>

```java
public IResolvable|AiGatewayProviderIntegrationConfig getIntegrationConfigInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---

##### `knownProviderInput`<sup>Optional</sup> <a name="knownProviderInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProviderInput"></a>

```java
public java.lang.String getKnownProviderInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `slugInput`<sup>Optional</sup> <a name="slugInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slugInput"></a>

```java
public java.lang.String getSlugInput();
```

- *Type:* java.lang.String

---

##### `costMultiplier`<sup>Required</sup> <a name="costMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplier"></a>

```java
public java.lang.Number getCostMultiplier();
```

- *Type:* java.lang.Number

---

##### `integrationAccountId`<sup>Required</sup> <a name="integrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountId"></a>

```java
public java.lang.String getIntegrationAccountId();
```

- *Type:* java.lang.String

---

##### `knownProvider`<sup>Required</sup> <a name="knownProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProvider"></a>

```java
public java.lang.String getKnownProvider();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slug"></a>

```java
public java.lang.String getSlug();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayProviderConfig <a name="AiGatewayProviderConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_provider.AiGatewayProviderConfig;

AiGatewayProviderConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .knownProvider(java.lang.String)
    .name(java.lang.String)
    .slug(java.lang.String)
//  .costMultiplier(java.lang.Number)
//  .integrationAccountId(java.lang.String)
//  .integrationConfig(AiGatewayProviderIntegrationConfig)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.knownProvider">knownProvider</a></code> | <code>java.lang.String</code> | Provider implementation. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.name">name</a></code> | <code>java.lang.String</code> | Human-readable name of the provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.slug">slug</a></code> | <code>java.lang.String</code> | Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.costMultiplier">costMultiplier</a></code> | <code>java.lang.Number</code> | Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationAccountId">integrationAccountId</a></code> | <code>java.lang.String</code> | ID of the integration account that holds the vendor credentials. Changing it forces a new provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationConfig">integrationConfig</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | Provider-specific integration settings. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `knownProvider`<sup>Required</sup> <a name="knownProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.knownProvider"></a>

```java
public java.lang.String getKnownProvider();
```

- *Type:* java.lang.String

Provider implementation.

Use `custom` for an OpenAI-compatible endpoint. Changing it forces a new provider. Valid values are `custom`, `anthropic`, `openai`, `azure_openai`, `bedrock`, `gemini`, `baseten`, `fireworks`, `together`, `typesafe`, `azure_foundry`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#known_provider | AiGatewayProvider#known_provider}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Human-readable name of the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#name | AiGatewayProvider#name}

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.slug"></a>

```java
public java.lang.String getSlug();
```

- *Type:* java.lang.String

Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#slug | AiGatewayProvider#slug}

---

##### `costMultiplier`<sup>Optional</sup> <a name="costMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.costMultiplier"></a>

```java
public java.lang.Number getCostMultiplier();
```

- *Type:* java.lang.Number

Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#cost_multiplier | AiGatewayProvider#cost_multiplier}

---

##### `integrationAccountId`<sup>Optional</sup> <a name="integrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationAccountId"></a>

```java
public java.lang.String getIntegrationAccountId();
```

- *Type:* java.lang.String

ID of the integration account that holds the vendor credentials. Changing it forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_account_id | AiGatewayProvider#integration_account_id}

---

##### `integrationConfig`<sup>Optional</sup> <a name="integrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationConfig"></a>

```java
public AiGatewayProviderIntegrationConfig getIntegrationConfig();
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

Provider-specific integration settings.

The API returns this block for every `custom` provider, so it is computed when unset. Changing any field forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_config | AiGatewayProvider#integration_config}

---

### AiGatewayProviderIntegrationConfig <a name="AiGatewayProviderIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_provider.AiGatewayProviderIntegrationConfig;

AiGatewayProviderIntegrationConfig.builder()
//  .bedrockRegion(java.lang.String)
//  .foundryProject(java.lang.String)
//  .foundryResourceId(java.lang.String)
//  .location(java.lang.String)
//  .projectId(java.lang.String)
//  .supportedOperations(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.bedrockRegion">bedrockRegion</a></code> | <code>java.lang.String</code> | AWS region, for `bedrock` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryProject">foundryProject</a></code> | <code>java.lang.String</code> | Azure AI Foundry project name, for `azure_foundry` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryResourceId">foundryResourceId</a></code> | <code>java.lang.String</code> | ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.location">location</a></code> | <code>java.lang.String</code> | GCP location, for `gemini` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.projectId">projectId</a></code> | <code>java.lang.String</code> | GCP project ID, for `gemini` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.supportedOperations">supportedOperations</a></code> | <code>java.util.List<java.lang.String></code> | Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`. |

---

##### `bedrockRegion`<sup>Optional</sup> <a name="bedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.bedrockRegion"></a>

```java
public java.lang.String getBedrockRegion();
```

- *Type:* java.lang.String

AWS region, for `bedrock` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#bedrock_region | AiGatewayProvider#bedrock_region}

---

##### `foundryProject`<sup>Optional</sup> <a name="foundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryProject"></a>

```java
public java.lang.String getFoundryProject();
```

- *Type:* java.lang.String

Azure AI Foundry project name, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_project | AiGatewayProvider#foundry_project}

---

##### `foundryResourceId`<sup>Optional</sup> <a name="foundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryResourceId"></a>

```java
public java.lang.String getFoundryResourceId();
```

- *Type:* java.lang.String

ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_resource_id | AiGatewayProvider#foundry_resource_id}

---

##### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.location"></a>

```java
public java.lang.String getLocation();
```

- *Type:* java.lang.String

GCP location, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#location | AiGatewayProvider#location}

---

##### `projectId`<sup>Optional</sup> <a name="projectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.projectId"></a>

```java
public java.lang.String getProjectId();
```

- *Type:* java.lang.String

GCP project ID, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#project_id | AiGatewayProvider#project_id}

---

##### `supportedOperations`<sup>Optional</sup> <a name="supportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.supportedOperations"></a>

```java
public java.util.List<java.lang.String> getSupportedOperations();
```

- *Type:* java.util.List<java.lang.String>

Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#supported_operations | AiGatewayProvider#supported_operations}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayProviderIntegrationConfigOutputReference <a name="AiGatewayProviderIntegrationConfigOutputReference" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_provider.AiGatewayProviderIntegrationConfigOutputReference;

new AiGatewayProviderIntegrationConfigOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetBedrockRegion">resetBedrockRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryProject">resetFoundryProject</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryResourceId">resetFoundryResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetLocation">resetLocation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetProjectId">resetProjectId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetSupportedOperations">resetSupportedOperations</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetBedrockRegion` <a name="resetBedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetBedrockRegion"></a>

```java
public void resetBedrockRegion()
```

##### `resetFoundryProject` <a name="resetFoundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryProject"></a>

```java
public void resetFoundryProject()
```

##### `resetFoundryResourceId` <a name="resetFoundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryResourceId"></a>

```java
public void resetFoundryResourceId()
```

##### `resetLocation` <a name="resetLocation" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetLocation"></a>

```java
public void resetLocation()
```

##### `resetProjectId` <a name="resetProjectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetProjectId"></a>

```java
public void resetProjectId()
```

##### `resetSupportedOperations` <a name="resetSupportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetSupportedOperations"></a>

```java
public void resetSupportedOperations()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegionInput">bedrockRegionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProjectInput">foundryProjectInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceIdInput">foundryResourceIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.locationInput">locationInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectIdInput">projectIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperationsInput">supportedOperationsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegion">bedrockRegion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProject">foundryProject</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceId">foundryResourceId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.location">location</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectId">projectId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperations">supportedOperations</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `bedrockRegionInput`<sup>Optional</sup> <a name="bedrockRegionInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegionInput"></a>

```java
public java.lang.String getBedrockRegionInput();
```

- *Type:* java.lang.String

---

##### `foundryProjectInput`<sup>Optional</sup> <a name="foundryProjectInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProjectInput"></a>

```java
public java.lang.String getFoundryProjectInput();
```

- *Type:* java.lang.String

---

##### `foundryResourceIdInput`<sup>Optional</sup> <a name="foundryResourceIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceIdInput"></a>

```java
public java.lang.String getFoundryResourceIdInput();
```

- *Type:* java.lang.String

---

##### `locationInput`<sup>Optional</sup> <a name="locationInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.locationInput"></a>

```java
public java.lang.String getLocationInput();
```

- *Type:* java.lang.String

---

##### `projectIdInput`<sup>Optional</sup> <a name="projectIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectIdInput"></a>

```java
public java.lang.String getProjectIdInput();
```

- *Type:* java.lang.String

---

##### `supportedOperationsInput`<sup>Optional</sup> <a name="supportedOperationsInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperationsInput"></a>

```java
public java.util.List<java.lang.String> getSupportedOperationsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `bedrockRegion`<sup>Required</sup> <a name="bedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegion"></a>

```java
public java.lang.String getBedrockRegion();
```

- *Type:* java.lang.String

---

##### `foundryProject`<sup>Required</sup> <a name="foundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProject"></a>

```java
public java.lang.String getFoundryProject();
```

- *Type:* java.lang.String

---

##### `foundryResourceId`<sup>Required</sup> <a name="foundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceId"></a>

```java
public java.lang.String getFoundryResourceId();
```

- *Type:* java.lang.String

---

##### `location`<sup>Required</sup> <a name="location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.location"></a>

```java
public java.lang.String getLocation();
```

- *Type:* java.lang.String

---

##### `projectId`<sup>Required</sup> <a name="projectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectId"></a>

```java
public java.lang.String getProjectId();
```

- *Type:* java.lang.String

---

##### `supportedOperations`<sup>Required</sup> <a name="supportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperations"></a>

```java
public java.util.List<java.lang.String> getSupportedOperations();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.internalValue"></a>

```java
public IResolvable|AiGatewayProviderIntegrationConfig getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---



