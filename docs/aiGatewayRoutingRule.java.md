# `aiGatewayRoutingRule` Submodule <a name="`aiGatewayRoutingRule` Submodule" id="@cdktn/provider-datadog.aiGatewayRoutingRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayRoutingRule <a name="AiGatewayRoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule | datadog_ai_gateway_routing_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRule;

AiGatewayRoutingRule.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .slug(java.lang.String)
    .tiers(IResolvable|java.util.List<AiGatewayRoutingRuleTiers>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.slug">slug</a></code> | <code>java.lang.String</code> | Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.tiers">tiers</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>></code> | Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.slug"></a>

- *Type:* java.lang.String

Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#slug | AiGatewayRoutingRule#slug}

---

##### `tiers`<sup>Required</sup> <a name="tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.tiers"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>>

Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#tiers | AiGatewayRoutingRule#tiers}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers">putTiers</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putTiers` <a name="putTiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers"></a>

```java
public void putTiers(IResolvable|java.util.List<AiGatewayRoutingRuleTiers> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRule;

AiGatewayRoutingRule.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRule;

AiGatewayRoutingRule.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRule;

AiGatewayRoutingRule.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRule;

AiGatewayRoutingRule.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),AiGatewayRoutingRule.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the AiGatewayRoutingRule to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing AiGatewayRoutingRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayRoutingRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.routeId">routeId</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiers">tiers</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList">AiGatewayRoutingRuleTiersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slugInput">slugInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiersInput">tiersInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slug">slug</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `routeId`<sup>Required</sup> <a name="routeId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.routeId"></a>

```java
public java.lang.Number getRouteId();
```

- *Type:* java.lang.Number

---

##### `tiers`<sup>Required</sup> <a name="tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiers"></a>

```java
public AiGatewayRoutingRuleTiersList getTiers();
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList">AiGatewayRoutingRuleTiersList</a>

---

##### `slugInput`<sup>Optional</sup> <a name="slugInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slugInput"></a>

```java
public java.lang.String getSlugInput();
```

- *Type:* java.lang.String

---

##### `tiersInput`<sup>Optional</sup> <a name="tiersInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiersInput"></a>

```java
public IResolvable|java.util.List<AiGatewayRoutingRuleTiers> getTiersInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>>

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slug"></a>

```java
public java.lang.String getSlug();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayRoutingRuleConfig <a name="AiGatewayRoutingRuleConfig" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleConfig;

AiGatewayRoutingRuleConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .slug(java.lang.String)
    .tiers(IResolvable|java.util.List<AiGatewayRoutingRuleTiers>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.slug">slug</a></code> | <code>java.lang.String</code> | Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.tiers">tiers</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>></code> | Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `slug`<sup>Required</sup> <a name="slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.slug"></a>

```java
public java.lang.String getSlug();
```

- *Type:* java.lang.String

Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#slug | AiGatewayRoutingRule#slug}

---

##### `tiers`<sup>Required</sup> <a name="tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.tiers"></a>

```java
public IResolvable|java.util.List<AiGatewayRoutingRuleTiers> getTiers();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>>

Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#tiers | AiGatewayRoutingRule#tiers}

---

### AiGatewayRoutingRuleTiers <a name="AiGatewayRoutingRuleTiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleTiers;

AiGatewayRoutingRuleTiers.builder()
    .targets(IResolvable|java.util.List<AiGatewayRoutingRuleTiersTargets>)
//  .classifier(AiGatewayRoutingRuleTiersClassifier)
//  .ordering(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.targets">targets</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>></code> | Destinations in the tier, in order. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.classifier">classifier</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.ordering">ordering</a></code> | <code>java.lang.String</code> | How the tier orders its targets. |

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.targets"></a>

```java
public IResolvable|java.util.List<AiGatewayRoutingRuleTiersTargets> getTargets();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>>

Destinations in the tier, in order.

A target is either a model, set with `provider` and `model`, or another routing rule, set with `routing_rule`. A routing rule target must be the only target in its tier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#targets | AiGatewayRoutingRule#targets}

---

##### `classifier`<sup>Optional</sup> <a name="classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.classifier"></a>

```java
public AiGatewayRoutingRuleTiersClassifier getClassifier();
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#classifier | AiGatewayRoutingRule#classifier}

---

##### `ordering`<sup>Optional</sup> <a name="ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.ordering"></a>

```java
public java.lang.String getOrdering();
```

- *Type:* java.lang.String

How the tier orders its targets.

`configured` tries them in the order listed. `weighted_affinity` spreads requests by each target's `weight`. `classified`, which lets a decision model pick one target by its `rubric`, is allowed only on the first tier. Valid values are `configured`, `weighted_affinity`, `classified`. Defaults to `"configured"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#ordering | AiGatewayRoutingRule#ordering}

---

### AiGatewayRoutingRuleTiersClassifier <a name="AiGatewayRoutingRuleTiersClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleTiersClassifier;

AiGatewayRoutingRuleTiersClassifier.builder()
    .model(java.lang.String)
    .provider(java.lang.String)
//  .confidenceThreshold(java.lang.Number)
//  .context(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.model">model</a></code> | <code>java.lang.String</code> | Canonical name of the decision model on that provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.provider">provider</a></code> | <code>java.lang.String</code> | Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.confidenceThreshold">confidenceThreshold</a></code> | <code>java.lang.Number</code> | Minimum confidence that the picked target must reach. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.context">context</a></code> | <code>java.lang.String</code> | Prompt that tells the decision model about the rule's traffic, up to 2000 characters. |

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.model"></a>

```java
public java.lang.String getModel();
```

- *Type:* java.lang.String

Canonical name of the decision model on that provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.provider"></a>

```java
public java.lang.String getProvider();
```

- *Type:* java.lang.String

Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

##### `confidenceThreshold`<sup>Optional</sup> <a name="confidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.confidenceThreshold"></a>

```java
public java.lang.Number getConfidenceThreshold();
```

- *Type:* java.lang.Number

Minimum confidence that the picked target must reach.

If the confidence is lower, the request goes to the default target. Value must be between 0.000000 and 1.000000. Defaults to `0.5`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#confidence_threshold | AiGatewayRoutingRule#confidence_threshold}

---

##### `context`<sup>Optional</sup> <a name="context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.context"></a>

```java
public java.lang.String getContext();
```

- *Type:* java.lang.String

Prompt that tells the decision model about the rule's traffic, up to 2000 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#context | AiGatewayRoutingRule#context}

---

### AiGatewayRoutingRuleTiersTargets <a name="AiGatewayRoutingRuleTiersTargets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleTiersTargets;

AiGatewayRoutingRuleTiersTargets.builder()
//  .default(java.lang.Boolean|IResolvable)
//  .model(java.lang.String)
//  .provider(java.lang.String)
//  .reasoningLevel(java.lang.String)
//  .routingRule(java.lang.String)
//  .rubric(java.lang.String)
//  .weight(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.default">default</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Marks the default target of a `classified` tier, which receives requests that don't match any rubric. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.model">model</a></code> | <code>java.lang.String</code> | Model to route to. Required for a model target. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.provider">provider</a></code> | <code>java.lang.String</code> | Slug of the provider to route to, or `*` to route to any provider that serves the model. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.reasoningLevel">reasoningLevel</a></code> | <code>java.lang.String</code> | Reasoning effort override for a model target. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.routingRule">routingRule</a></code> | <code>java.lang.String</code> | Slug of another routing rule to route to. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.rubric">rubric</a></code> | <code>java.lang.String</code> | Description of when the decision model should pick this target, up to 300 characters. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.weight">weight</a></code> | <code>java.lang.Number</code> | Relative weight of the target in a `weighted_affinity` tier. |

---

##### `default`<sup>Optional</sup> <a name="default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.default"></a>

```java
public java.lang.Boolean|IResolvable getDefault();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Marks the default target of a `classified` tier, which receives requests that don't match any rubric.

Each `classified` tier must have exactly one default target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#default | AiGatewayRoutingRule#default}

---

##### `model`<sup>Optional</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.model"></a>

```java
public java.lang.String getModel();
```

- *Type:* java.lang.String

Model to route to. Required for a model target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.provider"></a>

```java
public java.lang.String getProvider();
```

- *Type:* java.lang.String

Slug of the provider to route to, or `*` to route to any provider that serves the model.

Required for a model target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

##### `reasoningLevel`<sup>Optional</sup> <a name="reasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.reasoningLevel"></a>

```java
public java.lang.String getReasoningLevel();
```

- *Type:* java.lang.String

Reasoning effort override for a model target.

When unset, the caller's and provider's defaults apply. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#reasoning_level | AiGatewayRoutingRule#reasoning_level}

---

##### `routingRule`<sup>Optional</sup> <a name="routingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.routingRule"></a>

```java
public java.lang.String getRoutingRule();
```

- *Type:* java.lang.String

Slug of another routing rule to route to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#routing_rule | AiGatewayRoutingRule#routing_rule}

---

##### `rubric`<sup>Optional</sup> <a name="rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.rubric"></a>

```java
public java.lang.String getRubric();
```

- *Type:* java.lang.String

Description of when the decision model should pick this target, up to 300 characters.

Required on every target of a `classified` tier except the default one, and not allowed in other tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#rubric | AiGatewayRoutingRule#rubric}

---

##### `weight`<sup>Optional</sup> <a name="weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.weight"></a>

```java
public java.lang.Number getWeight();
```

- *Type:* java.lang.Number

Relative weight of the target in a `weighted_affinity` tier.

The API uses 1 when it's unset. Not allowed in other tiers. Value must be between 1 and 10000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#weight | AiGatewayRoutingRule#weight}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayRoutingRuleTiersClassifierOutputReference <a name="AiGatewayRoutingRuleTiersClassifierOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleTiersClassifierOutputReference;

new AiGatewayRoutingRuleTiersClassifierOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetConfidenceThreshold">resetConfidenceThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetContext">resetContext</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetConfidenceThreshold` <a name="resetConfidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetConfidenceThreshold"></a>

```java
public void resetConfidenceThreshold()
```

##### `resetContext` <a name="resetContext" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetContext"></a>

```java
public void resetContext()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThresholdInput">confidenceThresholdInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.contextInput">contextInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.modelInput">modelInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.providerInput">providerInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThreshold">confidenceThreshold</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.context">context</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.model">model</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.provider">provider</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `confidenceThresholdInput`<sup>Optional</sup> <a name="confidenceThresholdInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThresholdInput"></a>

```java
public java.lang.Number getConfidenceThresholdInput();
```

- *Type:* java.lang.Number

---

##### `contextInput`<sup>Optional</sup> <a name="contextInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.contextInput"></a>

```java
public java.lang.String getContextInput();
```

- *Type:* java.lang.String

---

##### `modelInput`<sup>Optional</sup> <a name="modelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.modelInput"></a>

```java
public java.lang.String getModelInput();
```

- *Type:* java.lang.String

---

##### `providerInput`<sup>Optional</sup> <a name="providerInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.providerInput"></a>

```java
public java.lang.String getProviderInput();
```

- *Type:* java.lang.String

---

##### `confidenceThreshold`<sup>Required</sup> <a name="confidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThreshold"></a>

```java
public java.lang.Number getConfidenceThreshold();
```

- *Type:* java.lang.Number

---

##### `context`<sup>Required</sup> <a name="context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.context"></a>

```java
public java.lang.String getContext();
```

- *Type:* java.lang.String

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.model"></a>

```java
public java.lang.String getModel();
```

- *Type:* java.lang.String

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.provider"></a>

```java
public java.lang.String getProvider();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.internalValue"></a>

```java
public IResolvable|AiGatewayRoutingRuleTiersClassifier getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---


### AiGatewayRoutingRuleTiersList <a name="AiGatewayRoutingRuleTiersList" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleTiersList;

new AiGatewayRoutingRuleTiersList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get"></a>

```java
public AiGatewayRoutingRuleTiersOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.internalValue"></a>

```java
public IResolvable|java.util.List<AiGatewayRoutingRuleTiers> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>>

---


### AiGatewayRoutingRuleTiersOutputReference <a name="AiGatewayRoutingRuleTiersOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleTiersOutputReference;

new AiGatewayRoutingRuleTiersOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier">putClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets">putTargets</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetClassifier">resetClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetOrdering">resetOrdering</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putClassifier` <a name="putClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier"></a>

```java
public void putClassifier(AiGatewayRoutingRuleTiersClassifier value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---

##### `putTargets` <a name="putTargets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets"></a>

```java
public void putTargets(IResolvable|java.util.List<AiGatewayRoutingRuleTiersTargets> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>>

---

##### `resetClassifier` <a name="resetClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetClassifier"></a>

```java
public void resetClassifier()
```

##### `resetOrdering` <a name="resetOrdering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetOrdering"></a>

```java
public void resetOrdering()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifier">classifier</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference">AiGatewayRoutingRuleTiersClassifierOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targets">targets</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList">AiGatewayRoutingRuleTiersTargetsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifierInput">classifierInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.orderingInput">orderingInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targetsInput">targetsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.ordering">ordering</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `classifier`<sup>Required</sup> <a name="classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifier"></a>

```java
public AiGatewayRoutingRuleTiersClassifierOutputReference getClassifier();
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference">AiGatewayRoutingRuleTiersClassifierOutputReference</a>

---

##### `targets`<sup>Required</sup> <a name="targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targets"></a>

```java
public AiGatewayRoutingRuleTiersTargetsList getTargets();
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList">AiGatewayRoutingRuleTiersTargetsList</a>

---

##### `classifierInput`<sup>Optional</sup> <a name="classifierInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifierInput"></a>

```java
public IResolvable|AiGatewayRoutingRuleTiersClassifier getClassifierInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---

##### `orderingInput`<sup>Optional</sup> <a name="orderingInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.orderingInput"></a>

```java
public java.lang.String getOrderingInput();
```

- *Type:* java.lang.String

---

##### `targetsInput`<sup>Optional</sup> <a name="targetsInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targetsInput"></a>

```java
public IResolvable|java.util.List<AiGatewayRoutingRuleTiersTargets> getTargetsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>>

---

##### `ordering`<sup>Required</sup> <a name="ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.ordering"></a>

```java
public java.lang.String getOrdering();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.internalValue"></a>

```java
public IResolvable|AiGatewayRoutingRuleTiers getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers">AiGatewayRoutingRuleTiers</a>

---


### AiGatewayRoutingRuleTiersTargetsList <a name="AiGatewayRoutingRuleTiersTargetsList" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleTiersTargetsList;

new AiGatewayRoutingRuleTiersTargetsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get"></a>

```java
public AiGatewayRoutingRuleTiersTargetsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<AiGatewayRoutingRuleTiersTargets> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>>

---


### AiGatewayRoutingRuleTiersTargetsOutputReference <a name="AiGatewayRoutingRuleTiersTargetsOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_routing_rule.AiGatewayRoutingRuleTiersTargetsOutputReference;

new AiGatewayRoutingRuleTiersTargetsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetDefault">resetDefault</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetModel">resetModel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetProvider">resetProvider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetReasoningLevel">resetReasoningLevel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRoutingRule">resetRoutingRule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRubric">resetRubric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetWeight">resetWeight</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetDefault` <a name="resetDefault" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetDefault"></a>

```java
public void resetDefault()
```

##### `resetModel` <a name="resetModel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetModel"></a>

```java
public void resetModel()
```

##### `resetProvider` <a name="resetProvider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetProvider"></a>

```java
public void resetProvider()
```

##### `resetReasoningLevel` <a name="resetReasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetReasoningLevel"></a>

```java
public void resetReasoningLevel()
```

##### `resetRoutingRule` <a name="resetRoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRoutingRule"></a>

```java
public void resetRoutingRule()
```

##### `resetRubric` <a name="resetRubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRubric"></a>

```java
public void resetRubric()
```

##### `resetWeight` <a name="resetWeight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetWeight"></a>

```java
public void resetWeight()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.defaultInput">defaultInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.modelInput">modelInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.providerInput">providerInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevelInput">reasoningLevelInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRuleInput">routingRuleInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubricInput">rubricInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weightInput">weightInput</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.default">default</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.model">model</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.provider">provider</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevel">reasoningLevel</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRule">routingRule</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubric">rubric</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weight">weight</a></code> | <code>java.lang.Number</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `defaultInput`<sup>Optional</sup> <a name="defaultInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.defaultInput"></a>

```java
public java.lang.Boolean|IResolvable getDefaultInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `modelInput`<sup>Optional</sup> <a name="modelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.modelInput"></a>

```java
public java.lang.String getModelInput();
```

- *Type:* java.lang.String

---

##### `providerInput`<sup>Optional</sup> <a name="providerInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.providerInput"></a>

```java
public java.lang.String getProviderInput();
```

- *Type:* java.lang.String

---

##### `reasoningLevelInput`<sup>Optional</sup> <a name="reasoningLevelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevelInput"></a>

```java
public java.lang.String getReasoningLevelInput();
```

- *Type:* java.lang.String

---

##### `routingRuleInput`<sup>Optional</sup> <a name="routingRuleInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRuleInput"></a>

```java
public java.lang.String getRoutingRuleInput();
```

- *Type:* java.lang.String

---

##### `rubricInput`<sup>Optional</sup> <a name="rubricInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubricInput"></a>

```java
public java.lang.String getRubricInput();
```

- *Type:* java.lang.String

---

##### `weightInput`<sup>Optional</sup> <a name="weightInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weightInput"></a>

```java
public java.lang.Number getWeightInput();
```

- *Type:* java.lang.Number

---

##### `default`<sup>Required</sup> <a name="default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.default"></a>

```java
public java.lang.Boolean|IResolvable getDefault();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `model`<sup>Required</sup> <a name="model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.model"></a>

```java
public java.lang.String getModel();
```

- *Type:* java.lang.String

---

##### `provider`<sup>Required</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.provider"></a>

```java
public java.lang.String getProvider();
```

- *Type:* java.lang.String

---

##### `reasoningLevel`<sup>Required</sup> <a name="reasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevel"></a>

```java
public java.lang.String getReasoningLevel();
```

- *Type:* java.lang.String

---

##### `routingRule`<sup>Required</sup> <a name="routingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRule"></a>

```java
public java.lang.String getRoutingRule();
```

- *Type:* java.lang.String

---

##### `rubric`<sup>Required</sup> <a name="rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubric"></a>

```java
public java.lang.String getRubric();
```

- *Type:* java.lang.String

---

##### `weight`<sup>Required</sup> <a name="weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weight"></a>

```java
public java.lang.Number getWeight();
```

- *Type:* java.lang.Number

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.internalValue"></a>

```java
public IResolvable|AiGatewayRoutingRuleTiersTargets getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets">AiGatewayRoutingRuleTiersTargets</a>

---



