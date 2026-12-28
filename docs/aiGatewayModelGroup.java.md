# `aiGatewayModelGroup` Submodule <a name="`aiGatewayModelGroup` Submodule" id="@cdktn/provider-datadog.aiGatewayModelGroup"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayModelGroup <a name="AiGatewayModelGroup" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group | datadog_ai_gateway_model_group}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_model_group.AiGatewayModelGroup;

AiGatewayModelGroup.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .allowFastMode(java.lang.Boolean|IResolvable)
//  .expiresAt(java.lang.String)
//  .maxReasoningLevel(java.lang.String)
//  .modelIds(java.util.List<java.lang.Number>)
//  .providerIds(java.util.List<java.lang.Number>)
//  .routingRuleSlugs(java.util.List<java.lang.String>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | Name of the model group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.allowFastMode">allowFastMode</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.expiresAt">expiresAt</a></code> | <code>java.lang.String</code> | RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.maxReasoningLevel">maxReasoningLevel</a></code> | <code>java.lang.String</code> | Maximum reasoning level permitted for requests that use the group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.modelIds">modelIds</a></code> | <code>java.util.List<java.lang.Number></code> | IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.providerIds">providerIds</a></code> | <code>java.util.List<java.lang.Number></code> | IDs of selected providers. A provider selection covers the provider's current and future models. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.routingRuleSlugs">routingRuleSlugs</a></code> | <code>java.util.List<java.lang.String></code> | Slugs of selected routing rules, such as `coding-route`. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.name"></a>

- *Type:* java.lang.String

Name of the model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#name | AiGatewayModelGroup#name}

---

##### `allowFastMode`<sup>Optional</sup> <a name="allowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.allowFastMode"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#allow_fast_mode | AiGatewayModelGroup#allow_fast_mode}

---

##### `expiresAt`<sup>Optional</sup> <a name="expiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.expiresAt"></a>

- *Type:* java.lang.String

RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial.

The API stores it in UTC at whole-second precision. It must be in the future when the model group is created; setting a past time on an existing model group expires it immediately. Remove the attribute to make the model group permanent again. Not supported on the default model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#expires_at | AiGatewayModelGroup#expires_at}

---

##### `maxReasoningLevel`<sup>Optional</sup> <a name="maxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.maxReasoningLevel"></a>

- *Type:* java.lang.String

Maximum reasoning level permitted for requests that use the group.

No group-specific limit applies when unset. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#max_reasoning_level | AiGatewayModelGroup#max_reasoning_level}

---

##### `modelIds`<sup>Optional</sup> <a name="modelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.modelIds"></a>

- *Type:* java.util.List<java.lang.Number>

IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#model_ids | AiGatewayModelGroup#model_ids}

---

##### `providerIds`<sup>Optional</sup> <a name="providerIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.providerIds"></a>

- *Type:* java.util.List<java.lang.Number>

IDs of selected providers. A provider selection covers the provider's current and future models.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#provider_ids | AiGatewayModelGroup#provider_ids}

---

##### `routingRuleSlugs`<sup>Optional</sup> <a name="routingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.routingRuleSlugs"></a>

- *Type:* java.util.List<java.lang.String>

Slugs of selected routing rules, such as `coding-route`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#routing_rule_slugs | AiGatewayModelGroup#routing_rule_slugs}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode">resetAllowFastMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt">resetExpiresAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel">resetMaxReasoningLevel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds">resetModelIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds">resetProviderIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs">resetRoutingRuleSlugs</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetAllowFastMode` <a name="resetAllowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode"></a>

```java
public void resetAllowFastMode()
```

##### `resetExpiresAt` <a name="resetExpiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt"></a>

```java
public void resetExpiresAt()
```

##### `resetMaxReasoningLevel` <a name="resetMaxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel"></a>

```java
public void resetMaxReasoningLevel()
```

##### `resetModelIds` <a name="resetModelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds"></a>

```java
public void resetModelIds()
```

##### `resetProviderIds` <a name="resetProviderIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds"></a>

```java
public void resetProviderIds()
```

##### `resetRoutingRuleSlugs` <a name="resetRoutingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs"></a>

```java
public void resetRoutingRuleSlugs()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_model_group.AiGatewayModelGroup;

AiGatewayModelGroup.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_model_group.AiGatewayModelGroup;

AiGatewayModelGroup.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_model_group.AiGatewayModelGroup;

AiGatewayModelGroup.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_model_group.AiGatewayModelGroup;

AiGatewayModelGroup.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),AiGatewayModelGroup.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the AiGatewayModelGroup to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing AiGatewayModelGroup that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayModelGroup to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired">expired</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput">allowFastModeInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput">expiresAtInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput">maxReasoningLevelInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput">modelIdsInput</a></code> | <code>java.util.List<java.lang.Number></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput">providerIdsInput</a></code> | <code>java.util.List<java.lang.Number></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput">routingRuleSlugsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode">allowFastMode</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt">expiresAt</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel">maxReasoningLevel</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds">modelIds</a></code> | <code>java.util.List<java.lang.Number></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds">providerIds</a></code> | <code>java.util.List<java.lang.Number></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs">routingRuleSlugs</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `expired`<sup>Required</sup> <a name="expired" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired"></a>

```java
public IResolvable getExpired();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `allowFastModeInput`<sup>Optional</sup> <a name="allowFastModeInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput"></a>

```java
public java.lang.Boolean|IResolvable getAllowFastModeInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `expiresAtInput`<sup>Optional</sup> <a name="expiresAtInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput"></a>

```java
public java.lang.String getExpiresAtInput();
```

- *Type:* java.lang.String

---

##### `maxReasoningLevelInput`<sup>Optional</sup> <a name="maxReasoningLevelInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput"></a>

```java
public java.lang.String getMaxReasoningLevelInput();
```

- *Type:* java.lang.String

---

##### `modelIdsInput`<sup>Optional</sup> <a name="modelIdsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput"></a>

```java
public java.util.List<java.lang.Number> getModelIdsInput();
```

- *Type:* java.util.List<java.lang.Number>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `providerIdsInput`<sup>Optional</sup> <a name="providerIdsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput"></a>

```java
public java.util.List<java.lang.Number> getProviderIdsInput();
```

- *Type:* java.util.List<java.lang.Number>

---

##### `routingRuleSlugsInput`<sup>Optional</sup> <a name="routingRuleSlugsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput"></a>

```java
public java.util.List<java.lang.String> getRoutingRuleSlugsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `allowFastMode`<sup>Required</sup> <a name="allowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode"></a>

```java
public java.lang.Boolean|IResolvable getAllowFastMode();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `expiresAt`<sup>Required</sup> <a name="expiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt"></a>

```java
public java.lang.String getExpiresAt();
```

- *Type:* java.lang.String

---

##### `maxReasoningLevel`<sup>Required</sup> <a name="maxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel"></a>

```java
public java.lang.String getMaxReasoningLevel();
```

- *Type:* java.lang.String

---

##### `modelIds`<sup>Required</sup> <a name="modelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds"></a>

```java
public java.util.List<java.lang.Number> getModelIds();
```

- *Type:* java.util.List<java.lang.Number>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `providerIds`<sup>Required</sup> <a name="providerIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds"></a>

```java
public java.util.List<java.lang.Number> getProviderIds();
```

- *Type:* java.util.List<java.lang.Number>

---

##### `routingRuleSlugs`<sup>Required</sup> <a name="routingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs"></a>

```java
public java.util.List<java.lang.String> getRoutingRuleSlugs();
```

- *Type:* java.util.List<java.lang.String>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayModelGroupConfig <a name="AiGatewayModelGroupConfig" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.ai_gateway_model_group.AiGatewayModelGroupConfig;

AiGatewayModelGroupConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .allowFastMode(java.lang.Boolean|IResolvable)
//  .expiresAt(java.lang.String)
//  .maxReasoningLevel(java.lang.String)
//  .modelIds(java.util.List<java.lang.Number>)
//  .providerIds(java.util.List<java.lang.Number>)
//  .routingRuleSlugs(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name">name</a></code> | <code>java.lang.String</code> | Name of the model group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode">allowFastMode</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt">expiresAt</a></code> | <code>java.lang.String</code> | RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel">maxReasoningLevel</a></code> | <code>java.lang.String</code> | Maximum reasoning level permitted for requests that use the group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds">modelIds</a></code> | <code>java.util.List<java.lang.Number></code> | IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds">providerIds</a></code> | <code>java.util.List<java.lang.Number></code> | IDs of selected providers. A provider selection covers the provider's current and future models. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs">routingRuleSlugs</a></code> | <code>java.util.List<java.lang.String></code> | Slugs of selected routing rules, such as `coding-route`. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#name | AiGatewayModelGroup#name}

---

##### `allowFastMode`<sup>Optional</sup> <a name="allowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode"></a>

```java
public java.lang.Boolean|IResolvable getAllowFastMode();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#allow_fast_mode | AiGatewayModelGroup#allow_fast_mode}

---

##### `expiresAt`<sup>Optional</sup> <a name="expiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt"></a>

```java
public java.lang.String getExpiresAt();
```

- *Type:* java.lang.String

RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial.

The API stores it in UTC at whole-second precision. It must be in the future when the model group is created; setting a past time on an existing model group expires it immediately. Remove the attribute to make the model group permanent again. Not supported on the default model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#expires_at | AiGatewayModelGroup#expires_at}

---

##### `maxReasoningLevel`<sup>Optional</sup> <a name="maxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel"></a>

```java
public java.lang.String getMaxReasoningLevel();
```

- *Type:* java.lang.String

Maximum reasoning level permitted for requests that use the group.

No group-specific limit applies when unset. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#max_reasoning_level | AiGatewayModelGroup#max_reasoning_level}

---

##### `modelIds`<sup>Optional</sup> <a name="modelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds"></a>

```java
public java.util.List<java.lang.Number> getModelIds();
```

- *Type:* java.util.List<java.lang.Number>

IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#model_ids | AiGatewayModelGroup#model_ids}

---

##### `providerIds`<sup>Optional</sup> <a name="providerIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds"></a>

```java
public java.util.List<java.lang.Number> getProviderIds();
```

- *Type:* java.util.List<java.lang.Number>

IDs of selected providers. A provider selection covers the provider's current and future models.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#provider_ids | AiGatewayModelGroup#provider_ids}

---

##### `routingRuleSlugs`<sup>Optional</sup> <a name="routingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs"></a>

```java
public java.util.List<java.lang.String> getRoutingRuleSlugs();
```

- *Type:* java.util.List<java.lang.String>

Slugs of selected routing rules, such as `coding-route`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#routing_rule_slugs | AiGatewayModelGroup#routing_rule_slugs}

---



