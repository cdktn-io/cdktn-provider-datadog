# `eventPipeline` Submodule <a name="`eventPipeline` Submodule" id="@cdktn/provider-datadog.eventPipeline"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EventPipeline <a name="EventPipeline" id="@cdktn/provider-datadog.eventPipeline.EventPipeline"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline | datadog_event_pipeline}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipeline;

EventPipeline.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .description(java.lang.String)
//  .filter(EventPipelineFilter)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .processors(IResolvable|java.util.List<EventPipelineProcessors>)
//  .tags(java.util.List<java.lang.String>)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.name">name</a></code> | <code>java.lang.String</code> | The name of the event pipeline. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.description">description</a></code> | <code>java.lang.String</code> | A description of the event pipeline. Omit it for no description; an empty string isn't accepted. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | The filter that selects which events the pipeline processes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the event pipeline is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.processors">processors</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>></code> | The ordered list of processors applied to events that match the pipeline filter. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.tags">tags</a></code> | <code>java.util.List<java.lang.String></code> | A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.name"></a>

- *Type:* java.lang.String

The name of the event pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.description"></a>

- *Type:* java.lang.String

A description of the event pipeline. Omit it for no description; an empty string isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#description | EventPipeline#description}

---

##### `filter`<sup>Optional</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.filter"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

The filter that selects which events the pipeline processes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.isEnabled"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the event pipeline is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `processors`<sup>Optional</sup> <a name="processors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.processors"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>>

The ordered list of processors applied to events that match the pipeline filter.

Each entry must set exactly one processor type. Omit it for a pipeline without processors; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#processors | EventPipeline#processors}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.tags"></a>

- *Type:* java.util.List<java.lang.String>

A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#tags | EventPipeline#tags}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter">putFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors">putProcessors</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetFilter">resetFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetProcessors">resetProcessors</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putFilter` <a name="putFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter"></a>

```java
public void putFilter(EventPipelineFilter value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---

##### `putProcessors` <a name="putProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors"></a>

```java
public void putProcessors(IResolvable|java.util.List<EventPipelineProcessors> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>>

---

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetDescription"></a>

```java
public void resetDescription()
```

##### `resetFilter` <a name="resetFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetFilter"></a>

```java
public void resetFilter()
```

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetProcessors` <a name="resetProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetProcessors"></a>

```java
public void resetProcessors()
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetTags"></a>

```java
public void resetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipeline;

EventPipeline.isConstruct(java.lang.Object x)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipeline;

EventPipeline.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipeline;

EventPipeline.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipeline;

EventPipeline.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),EventPipeline.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the EventPipeline to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing EventPipeline that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the EventPipeline to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isReadOnly">isReadOnly</a></code> | <code>io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processors">processors</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList">EventPipelineProcessorsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.descriptionInput">descriptionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filterInput">filterInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processorsInput">processorsInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tagsInput">tagsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.description">description</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tags">tags</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `filter`<sup>Required</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filter"></a>

```java
public EventPipelineFilterOutputReference getFilter();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `isReadOnly`<sup>Required</sup> <a name="isReadOnly" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isReadOnly"></a>

```java
public IResolvable getIsReadOnly();
```

- *Type:* io.cdktn.cdktn.IResolvable

---

##### `processors`<sup>Required</sup> <a name="processors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processors"></a>

```java
public EventPipelineProcessorsList getProcessors();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList">EventPipelineProcessorsList</a>

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.descriptionInput"></a>

```java
public java.lang.String getDescriptionInput();
```

- *Type:* java.lang.String

---

##### `filterInput`<sup>Optional</sup> <a name="filterInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filterInput"></a>

```java
public IResolvable|EventPipelineFilter getFilterInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `processorsInput`<sup>Optional</sup> <a name="processorsInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processorsInput"></a>

```java
public IResolvable|java.util.List<EventPipelineProcessors> getProcessorsInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>>

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tagsInput"></a>

```java
public java.util.List<java.lang.String> getTagsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tags"></a>

```java
public java.util.List<java.lang.String> getTags();
```

- *Type:* java.util.List<java.lang.String>

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### EventPipelineConfig <a name="EventPipelineConfig" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineConfig;

EventPipelineConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .name(java.lang.String)
//  .description(java.lang.String)
//  .filter(EventPipelineFilter)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .processors(IResolvable|java.util.List<EventPipelineProcessors>)
//  .tags(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.name">name</a></code> | <code>java.lang.String</code> | The name of the event pipeline. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.description">description</a></code> | <code>java.lang.String</code> | A description of the event pipeline. Omit it for no description; an empty string isn't accepted. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | The filter that selects which events the pipeline processes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the event pipeline is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.processors">processors</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>></code> | The ordered list of processors applied to events that match the pipeline filter. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.tags">tags</a></code> | <code>java.util.List<java.lang.String></code> | A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

The name of the event pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.description"></a>

```java
public java.lang.String getDescription();
```

- *Type:* java.lang.String

A description of the event pipeline. Omit it for no description; an empty string isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#description | EventPipeline#description}

---

##### `filter`<sup>Optional</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.filter"></a>

```java
public EventPipelineFilter getFilter();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

The filter that selects which events the pipeline processes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the event pipeline is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `processors`<sup>Optional</sup> <a name="processors" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.processors"></a>

```java
public IResolvable|java.util.List<EventPipelineProcessors> getProcessors();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>>

The ordered list of processors applied to events that match the pipeline filter.

Each entry must set exactly one processor type. Omit it for a pipeline without processors; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#processors | EventPipeline#processors}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.tags"></a>

```java
public java.util.List<java.lang.String> getTags();
```

- *Type:* java.util.List<java.lang.String>

A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#tags | EventPipeline#tags}

---

### EventPipelineFilter <a name="EventPipelineFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineFilter;

EventPipelineFilter.builder()
    .query(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.property.query">query</a></code> | <code>java.lang.String</code> | The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.property.query"></a>

```java
public java.lang.String getQuery();
```

- *Type:* java.lang.String

The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

### EventPipelineProcessors <a name="EventPipelineProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessors;

EventPipelineProcessors.builder()
//  .aggregationKeyProcessor(EventPipelineProcessorsAggregationKeyProcessor)
//  .arithmeticProcessor(EventPipelineProcessorsArithmeticProcessor)
//  .attributeRemapper(EventPipelineProcessorsAttributeRemapper)
//  .categoryProcessor(EventPipelineProcessorsCategoryProcessor)
//  .dateRemapper(EventPipelineProcessorsDateRemapper)
//  .grokParser(EventPipelineProcessorsGrokParser)
//  .lookupProcessor(EventPipelineProcessorsLookupProcessor)
//  .referenceTableLookupProcessor(EventPipelineProcessorsReferenceTableLookupProcessor)
//  .serviceRemapper(EventPipelineProcessorsServiceRemapper)
//  .statusRemapper(EventPipelineProcessorsStatusRemapper)
//  .stringBuilderProcessor(EventPipelineProcessorsStringBuilderProcessor)
//  .vrlProcessor(EventPipelineProcessorsVrlProcessor)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.aggregationKeyProcessor">aggregationKeyProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.arithmeticProcessor">arithmeticProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | Arithmetic processor, which stores the result of a formula over event attributes in a target attribute. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.attributeRemapper">attributeRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.categoryProcessor">categoryProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.dateRemapper">dateRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | Date remapper, which defines the event timestamp from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.grokParser">grokParser</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | Grok parser, which extracts attributes from a semi-structured text attribute using grok rules. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.lookupProcessor">lookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.referenceTableLookupProcessor">referenceTableLookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.serviceRemapper">serviceRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a></code> | Service remapper, which defines the event service from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.statusRemapper">statusRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a></code> | Status remapper, which defines the event status from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.stringBuilderProcessor">stringBuilderProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | String builder processor, which stores the result of a template over event attributes and raw text in a target attribute. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.vrlProcessor">vrlProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields. |

---

##### `aggregationKeyProcessor`<sup>Optional</sup> <a name="aggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.aggregationKeyProcessor"></a>

```java
public EventPipelineProcessorsAggregationKeyProcessor getAggregationKeyProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#aggregation_key_processor | EventPipeline#aggregation_key_processor}

---

##### `arithmeticProcessor`<sup>Optional</sup> <a name="arithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.arithmeticProcessor"></a>

```java
public EventPipelineProcessorsArithmeticProcessor getArithmeticProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

Arithmetic processor, which stores the result of a formula over event attributes in a target attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#arithmetic_processor | EventPipeline#arithmetic_processor}

---

##### `attributeRemapper`<sup>Optional</sup> <a name="attributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.attributeRemapper"></a>

```java
public EventPipelineProcessorsAttributeRemapper getAttributeRemapper();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#attribute_remapper | EventPipeline#attribute_remapper}

---

##### `categoryProcessor`<sup>Optional</sup> <a name="categoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.categoryProcessor"></a>

```java
public EventPipelineProcessorsCategoryProcessor getCategoryProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#category_processor | EventPipeline#category_processor}

---

##### `dateRemapper`<sup>Optional</sup> <a name="dateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.dateRemapper"></a>

```java
public EventPipelineProcessorsDateRemapper getDateRemapper();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

Date remapper, which defines the event timestamp from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#date_remapper | EventPipeline#date_remapper}

---

##### `grokParser`<sup>Optional</sup> <a name="grokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.grokParser"></a>

```java
public EventPipelineProcessorsGrokParser getGrokParser();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

Grok parser, which extracts attributes from a semi-structured text attribute using grok rules.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok_parser | EventPipeline#grok_parser}

---

##### `lookupProcessor`<sup>Optional</sup> <a name="lookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.lookupProcessor"></a>

```java
public EventPipelineProcessorsLookupProcessor getLookupProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_processor | EventPipeline#lookup_processor}

---

##### `referenceTableLookupProcessor`<sup>Optional</sup> <a name="referenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.referenceTableLookupProcessor"></a>

```java
public EventPipelineProcessorsReferenceTableLookupProcessor getReferenceTableLookupProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#reference_table_lookup_processor | EventPipeline#reference_table_lookup_processor}

---

##### `serviceRemapper`<sup>Optional</sup> <a name="serviceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.serviceRemapper"></a>

```java
public EventPipelineProcessorsServiceRemapper getServiceRemapper();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

Service remapper, which defines the event service from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#service_remapper | EventPipeline#service_remapper}

---

##### `statusRemapper`<sup>Optional</sup> <a name="statusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.statusRemapper"></a>

```java
public EventPipelineProcessorsStatusRemapper getStatusRemapper();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

Status remapper, which defines the event status from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#status_remapper | EventPipeline#status_remapper}

---

##### `stringBuilderProcessor`<sup>Optional</sup> <a name="stringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.stringBuilderProcessor"></a>

```java
public EventPipelineProcessorsStringBuilderProcessor getStringBuilderProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

String builder processor, which stores the result of a template over event attributes and raw text in a target attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#string_builder_processor | EventPipeline#string_builder_processor}

---

##### `vrlProcessor`<sup>Optional</sup> <a name="vrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.vrlProcessor"></a>

```java
public EventPipelineProcessorsVrlProcessor getVrlProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#vrl_processor | EventPipeline#vrl_processor}

---

### EventPipelineProcessorsAggregationKeyProcessor <a name="EventPipelineProcessorsAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsAggregationKeyProcessor;

EventPipelineProcessorsAggregationKeyProcessor.builder()
    .sources(java.util.List<java.lang.String>)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
//  .overwriteExisting(java.lang.Boolean|IResolvable)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.sources">sources</a></code> | <code>java.util.List<java.lang.String></code> | Event attributes and tags whose values are hashed into the aggregation key. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.overwriteExisting">overwriteExisting</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether to replace an aggregation key the event already has. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.sources"></a>

```java
public java.util.List<java.lang.String> getSources();
```

- *Type:* java.util.List<java.lang.String>

Event attributes and tags whose values are hashed into the aggregation key.

Prefix a value with `@` to use an event attribute (for example `@check.name`); any other value is a tag key (for example `host`). Between 1 and 5 sources.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `overwriteExisting`<sup>Optional</sup> <a name="overwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.overwriteExisting"></a>

```java
public java.lang.Boolean|IResolvable getOverwriteExisting();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether to replace an aggregation key the event already has.

If `false`, events that already have an aggregation key are left unchanged. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#overwrite_existing | EventPipeline#overwrite_existing}

---

### EventPipelineProcessorsArithmeticProcessor <a name="EventPipelineProcessorsArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsArithmeticProcessor;

EventPipelineProcessorsArithmeticProcessor.builder()
    .expression(java.lang.String)
    .target(java.lang.String)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .isReplaceMissing(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.expression">expression</a></code> | <code>java.lang.String</code> | Arithmetic operation between one or more event attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.target">target</a></code> | <code>java.lang.String</code> | Name of the attribute that contains the result of the arithmetic operation. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isReplaceMissing">isReplaceMissing</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | If `true`, replaces all missing attributes in `expression` with `0`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.expression"></a>

```java
public java.lang.String getExpression();
```

- *Type:* java.lang.String

Arithmetic operation between one or more event attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#expression | EventPipeline#expression}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

Name of the attribute that contains the result of the arithmetic operation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `isReplaceMissing`<sup>Optional</sup> <a name="isReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isReplaceMissing"></a>

```java
public java.lang.Boolean|IResolvable getIsReplaceMissing();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

If `true`, replaces all missing attributes in `expression` with `0`.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsAttributeRemapper <a name="EventPipelineProcessorsAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsAttributeRemapper;

EventPipelineProcessorsAttributeRemapper.builder()
    .sources(java.util.List<java.lang.String>)
    .target(java.lang.String)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
//  .overrideOnConflict(java.lang.Boolean|IResolvable)
//  .preserveSource(java.lang.Boolean|IResolvable)
//  .sourceType(java.lang.String)
//  .targetFormat(java.lang.String)
//  .targetType(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sources">sources</a></code> | <code>java.util.List<java.lang.String></code> | List of source attributes or tags. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.target">target</a></code> | <code>java.lang.String</code> | Final attribute or tag name to remap the sources to. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.overrideOnConflict">overrideOnConflict</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether to override the target element if it is already set. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.preserveSource">preserveSource</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether to preserve the remapped source element instead of removing it. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sourceType">sourceType</a></code> | <code>java.lang.String</code> | Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetFormat">targetFormat</a></code> | <code>java.lang.String</code> | If the `target_type` is `attribute`, try to cast the value to this type. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetType">targetType</a></code> | <code>java.lang.String</code> | Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sources"></a>

```java
public java.util.List<java.lang.String> getSources();
```

- *Type:* java.util.List<java.lang.String>

List of source attributes or tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

Final attribute or tag name to remap the sources to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `overrideOnConflict`<sup>Optional</sup> <a name="overrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.overrideOnConflict"></a>

```java
public java.lang.Boolean|IResolvable getOverrideOnConflict();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether to override the target element if it is already set. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#override_on_conflict | EventPipeline#override_on_conflict}

---

##### `preserveSource`<sup>Optional</sup> <a name="preserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.preserveSource"></a>

```java
public java.lang.Boolean|IResolvable getPreserveSource();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether to preserve the remapped source element instead of removing it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#preserve_source | EventPipeline#preserve_source}

---

##### `sourceType`<sup>Optional</sup> <a name="sourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sourceType"></a>

```java
public java.lang.String getSourceType();
```

- *Type:* java.lang.String

Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source_type | EventPipeline#source_type}

---

##### `targetFormat`<sup>Optional</sup> <a name="targetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetFormat"></a>

```java
public java.lang.String getTargetFormat();
```

- *Type:* java.lang.String

If the `target_type` is `attribute`, try to cast the value to this type.

If the cast is not possible, the original type is kept. Must not be set when `target_type` is `tag`. Valid values are `auto`, `string`, `integer`, `double`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_format | EventPipeline#target_format}

---

##### `targetType`<sup>Optional</sup> <a name="targetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetType"></a>

```java
public java.lang.String getTargetType();
```

- *Type:* java.lang.String

Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_type | EventPipeline#target_type}

---

### EventPipelineProcessorsCategoryProcessor <a name="EventPipelineProcessorsCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsCategoryProcessor;

EventPipelineProcessorsCategoryProcessor.builder()
    .categories(IResolvable|java.util.List<EventPipelineProcessorsCategoryProcessorCategories>)
    .target(java.lang.String)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.categories">categories</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>></code> | List of categories, each with a filter and the value to assign to events that match it. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.target">target</a></code> | <code>java.lang.String</code> | Name of the target attribute whose value is defined by the matching category. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.categories"></a>

```java
public IResolvable|java.util.List<EventPipelineProcessorsCategoryProcessorCategories> getCategories();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>>

List of categories, each with a filter and the value to assign to events that match it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#categories | EventPipeline#categories}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

Name of the target attribute whose value is defined by the matching category.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsCategoryProcessorCategories <a name="EventPipelineProcessorsCategoryProcessorCategories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsCategoryProcessorCategories;

EventPipelineProcessorsCategoryProcessorCategories.builder()
//  .filter(EventPipelineProcessorsCategoryProcessorCategoriesFilter)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a></code> | Filter that selects the events that belong to the category. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.name">name</a></code> | <code>java.lang.String</code> | Value to assign to the target attribute when the category filter matches. |

---

##### `filter`<sup>Optional</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.filter"></a>

```java
public EventPipelineProcessorsCategoryProcessorCategoriesFilter getFilter();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

Filter that selects the events that belong to the category.

Omit it for no filter; the API stores an omitted filter as an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Value to assign to the target attribute when the category filter matches.

Omit it for no value; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsCategoryProcessorCategoriesFilter <a name="EventPipelineProcessorsCategoryProcessorCategoriesFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter;

EventPipelineProcessorsCategoryProcessorCategoriesFilter.builder()
    .query(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.property.query">query</a></code> | <code>java.lang.String</code> | The event search query that selects the events that belong to the category. |

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.property.query"></a>

```java
public java.lang.String getQuery();
```

- *Type:* java.lang.String

The event search query that selects the events that belong to the category.

An empty query isn't accepted; omit `filter` instead.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

### EventPipelineProcessorsDateRemapper <a name="EventPipelineProcessorsDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsDateRemapper;

EventPipelineProcessorsDateRemapper.builder()
    .sources(java.util.List<java.lang.String>)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.sources">sources</a></code> | <code>java.util.List<java.lang.String></code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.sources"></a>

```java
public java.util.List<java.lang.String> getSources();
```

- *Type:* java.util.List<java.lang.String>

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsGrokParser <a name="EventPipelineProcessorsGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsGrokParser;

EventPipelineProcessorsGrokParser.builder()
    .grok(EventPipelineProcessorsGrokParserGrok)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
//  .samples(java.util.List<java.lang.String>)
//  .source(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.grok">grok</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | The grok rules of the parser. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.samples">samples</a></code> | <code>java.util.List<java.lang.String></code> | List of sample events used to test the grok parser. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.source">source</a></code> | <code>java.lang.String</code> | Name of the event attribute to parse. Defaults to `"message"`. |

---

##### `grok`<sup>Required</sup> <a name="grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.grok"></a>

```java
public EventPipelineProcessorsGrokParserGrok getGrok();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

The grok rules of the parser.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok | EventPipeline#grok}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `samples`<sup>Optional</sup> <a name="samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.samples"></a>

```java
public java.util.List<java.lang.String> getSamples();
```

- *Type:* java.util.List<java.lang.String>

List of sample events used to test the grok parser.

At most 5 samples. Omit it for no samples; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#samples | EventPipeline#samples}

---

##### `source`<sup>Optional</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.source"></a>

```java
public java.lang.String getSource();
```

- *Type:* java.lang.String

Name of the event attribute to parse. Defaults to `"message"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

### EventPipelineProcessorsGrokParserGrok <a name="EventPipelineProcessorsGrokParserGrok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsGrokParserGrok;

EventPipelineProcessorsGrokParserGrok.builder()
    .matchRules(java.lang.String)
//  .supportRules(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.matchRules">matchRules</a></code> | <code>java.lang.String</code> | Match rules for the grok parser, separated by a new line. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.supportRules">supportRules</a></code> | <code>java.lang.String</code> | Support rules for the grok parser, separated by a new line. Defaults to `""`. |

---

##### `matchRules`<sup>Required</sup> <a name="matchRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.matchRules"></a>

```java
public java.lang.String getMatchRules();
```

- *Type:* java.lang.String

Match rules for the grok parser, separated by a new line.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#match_rules | EventPipeline#match_rules}

---

##### `supportRules`<sup>Optional</sup> <a name="supportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.supportRules"></a>

```java
public java.lang.String getSupportRules();
```

- *Type:* java.lang.String

Support rules for the grok parser, separated by a new line. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#support_rules | EventPipeline#support_rules}

---

### EventPipelineProcessorsLookupProcessor <a name="EventPipelineProcessorsLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsLookupProcessor;

EventPipelineProcessorsLookupProcessor.builder()
    .lookupTable(java.util.List<java.lang.String>)
    .source(java.lang.String)
    .target(java.lang.String)
//  .defaultLookup(java.lang.String)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.lookupTable">lookupTable</a></code> | <code>java.util.List<java.lang.String></code> | Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.source">source</a></code> | <code>java.lang.String</code> | Source attribute used to perform the lookup. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.target">target</a></code> | <code>java.lang.String</code> | Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.defaultLookup">defaultLookup</a></code> | <code>java.lang.String</code> | Value to set the target attribute to if the source value is not found in the mapping table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `lookupTable`<sup>Required</sup> <a name="lookupTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.lookupTable"></a>

```java
public java.util.List<java.lang.String> getLookupTable();
```

- *Type:* java.util.List<java.lang.String>

Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_table | EventPipeline#lookup_table}

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.source"></a>

```java
public java.lang.String getSource();
```

- *Type:* java.lang.String

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `defaultLookup`<sup>Optional</sup> <a name="defaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.defaultLookup"></a>

```java
public java.lang.String getDefaultLookup();
```

- *Type:* java.lang.String

Value to set the target attribute to if the source value is not found in the mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#default_lookup | EventPipeline#default_lookup}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsReferenceTableLookupProcessor <a name="EventPipelineProcessorsReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsReferenceTableLookupProcessor;

EventPipelineProcessorsReferenceTableLookupProcessor.builder()
    .lookupEnrichmentTable(java.lang.String)
    .source(java.lang.String)
    .target(java.lang.String)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.lookupEnrichmentTable">lookupEnrichmentTable</a></code> | <code>java.lang.String</code> | Name of the Reference Table that maps source values to target values. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.source">source</a></code> | <code>java.lang.String</code> | Source attribute used to perform the lookup. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.target">target</a></code> | <code>java.lang.String</code> | Name of the attribute that contains the corresponding value from the Reference Table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `lookupEnrichmentTable`<sup>Required</sup> <a name="lookupEnrichmentTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.lookupEnrichmentTable"></a>

```java
public java.lang.String getLookupEnrichmentTable();
```

- *Type:* java.lang.String

Name of the Reference Table that maps source values to target values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_enrichment_table | EventPipeline#lookup_enrichment_table}

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.source"></a>

```java
public java.lang.String getSource();
```

- *Type:* java.lang.String

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

Name of the attribute that contains the corresponding value from the Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsServiceRemapper <a name="EventPipelineProcessorsServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsServiceRemapper;

EventPipelineProcessorsServiceRemapper.builder()
    .sources(java.util.List<java.lang.String>)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.sources">sources</a></code> | <code>java.util.List<java.lang.String></code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.sources"></a>

```java
public java.util.List<java.lang.String> getSources();
```

- *Type:* java.util.List<java.lang.String>

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsStatusRemapper <a name="EventPipelineProcessorsStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsStatusRemapper;

EventPipelineProcessorsStatusRemapper.builder()
    .sources(java.util.List<java.lang.String>)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.sources">sources</a></code> | <code>java.util.List<java.lang.String></code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.sources"></a>

```java
public java.util.List<java.lang.String> getSources();
```

- *Type:* java.util.List<java.lang.String>

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsStringBuilderProcessor <a name="EventPipelineProcessorsStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsStringBuilderProcessor;

EventPipelineProcessorsStringBuilderProcessor.builder()
    .target(java.lang.String)
    .template(java.lang.String)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .isReplaceMissing(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.target">target</a></code> | <code>java.lang.String</code> | Name of the attribute that contains the result of the template. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.template">template</a></code> | <code>java.lang.String</code> | A formula with one or more attributes and raw text. At most 256 characters. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isReplaceMissing">isReplaceMissing</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | If `true`, replaces all missing attributes in `template` with an empty string. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

Name of the attribute that contains the result of the template.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.template"></a>

```java
public java.lang.String getTemplate();
```

- *Type:* java.lang.String

A formula with one or more attributes and raw text. At most 256 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#template | EventPipeline#template}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `isReplaceMissing`<sup>Optional</sup> <a name="isReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isReplaceMissing"></a>

```java
public java.lang.Boolean|IResolvable getIsReplaceMissing();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

If `true`, replaces all missing attributes in `template` with an empty string.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsVrlProcessor <a name="EventPipelineProcessorsVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsVrlProcessor;

EventPipelineProcessorsVrlProcessor.builder()
    .script(java.lang.String)
//  .isEnabled(java.lang.Boolean|IResolvable)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.script">script</a></code> | <code>java.lang.String</code> | The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.name">name</a></code> | <code>java.lang.String</code> | Name of the processor. |

---

##### `script`<sup>Required</sup> <a name="script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.script"></a>

```java
public java.lang.String getScript();
```

- *Type:* java.lang.String

The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#script | EventPipeline#script}

---

##### `isEnabled`<sup>Optional</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `name`<sup>Optional</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

## Classes <a name="Classes" id="Classes"></a>

### EventPipelineFilterOutputReference <a name="EventPipelineFilterOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineFilterOutputReference;

new EventPipelineFilterOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.queryInput">queryInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.query">query</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `queryInput`<sup>Optional</sup> <a name="queryInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.queryInput"></a>

```java
public java.lang.String getQueryInput();
```

- *Type:* java.lang.String

---

##### `query`<sup>Required</sup> <a name="query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.query"></a>

```java
public java.lang.String getQuery();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineFilter getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---


### EventPipelineProcessorsAggregationKeyProcessorOutputReference <a name="EventPipelineProcessorsAggregationKeyProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference;

new EventPipelineProcessorsAggregationKeyProcessorOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetOverwriteExisting">resetOverwriteExisting</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetName"></a>

```java
public void resetName()
```

##### `resetOverwriteExisting` <a name="resetOverwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetOverwriteExisting"></a>

```java
public void resetOverwriteExisting()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExistingInput">overwriteExistingInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sourcesInput">sourcesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExisting">overwriteExisting</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sources">sources</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `overwriteExistingInput`<sup>Optional</sup> <a name="overwriteExistingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExistingInput"></a>

```java
public java.lang.Boolean|IResolvable getOverwriteExistingInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `sourcesInput`<sup>Optional</sup> <a name="sourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sourcesInput"></a>

```java
public java.util.List<java.lang.String> getSourcesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `overwriteExisting`<sup>Required</sup> <a name="overwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExisting"></a>

```java
public java.lang.Boolean|IResolvable getOverwriteExisting();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sources"></a>

```java
public java.util.List<java.lang.String> getSources();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsAggregationKeyProcessor getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---


### EventPipelineProcessorsArithmeticProcessorOutputReference <a name="EventPipelineProcessorsArithmeticProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsArithmeticProcessorOutputReference;

new EventPipelineProcessorsArithmeticProcessorOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsReplaceMissing">resetIsReplaceMissing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetIsReplaceMissing` <a name="resetIsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsReplaceMissing"></a>

```java
public void resetIsReplaceMissing()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expressionInput">expressionInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissingInput">isReplaceMissingInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expression">expression</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissing">isReplaceMissing</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.target">target</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `expressionInput`<sup>Optional</sup> <a name="expressionInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expressionInput"></a>

```java
public java.lang.String getExpressionInput();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `isReplaceMissingInput`<sup>Optional</sup> <a name="isReplaceMissingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissingInput"></a>

```java
public java.lang.Boolean|IResolvable getIsReplaceMissingInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.targetInput"></a>

```java
public java.lang.String getTargetInput();
```

- *Type:* java.lang.String

---

##### `expression`<sup>Required</sup> <a name="expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expression"></a>

```java
public java.lang.String getExpression();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `isReplaceMissing`<sup>Required</sup> <a name="isReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissing"></a>

```java
public java.lang.Boolean|IResolvable getIsReplaceMissing();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsArithmeticProcessor getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---


### EventPipelineProcessorsAttributeRemapperOutputReference <a name="EventPipelineProcessorsAttributeRemapperOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsAttributeRemapperOutputReference;

new EventPipelineProcessorsAttributeRemapperOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetOverrideOnConflict">resetOverrideOnConflict</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetPreserveSource">resetPreserveSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetSourceType">resetSourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetFormat">resetTargetFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetType">resetTargetType</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetName"></a>

```java
public void resetName()
```

##### `resetOverrideOnConflict` <a name="resetOverrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetOverrideOnConflict"></a>

```java
public void resetOverrideOnConflict()
```

##### `resetPreserveSource` <a name="resetPreserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetPreserveSource"></a>

```java
public void resetPreserveSource()
```

##### `resetSourceType` <a name="resetSourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetSourceType"></a>

```java
public void resetSourceType()
```

##### `resetTargetFormat` <a name="resetTargetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetFormat"></a>

```java
public void resetTargetFormat()
```

##### `resetTargetType` <a name="resetTargetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetType"></a>

```java
public void resetTargetType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflictInput">overrideOnConflictInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSourceInput">preserveSourceInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourcesInput">sourcesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceTypeInput">sourceTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormatInput">targetFormatInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetInput">targetInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetTypeInput">targetTypeInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflict">overrideOnConflict</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSource">preserveSource</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sources">sources</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceType">sourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.target">target</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormat">targetFormat</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetType">targetType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `overrideOnConflictInput`<sup>Optional</sup> <a name="overrideOnConflictInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflictInput"></a>

```java
public java.lang.Boolean|IResolvable getOverrideOnConflictInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `preserveSourceInput`<sup>Optional</sup> <a name="preserveSourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSourceInput"></a>

```java
public java.lang.Boolean|IResolvable getPreserveSourceInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `sourcesInput`<sup>Optional</sup> <a name="sourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourcesInput"></a>

```java
public java.util.List<java.lang.String> getSourcesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `sourceTypeInput`<sup>Optional</sup> <a name="sourceTypeInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceTypeInput"></a>

```java
public java.lang.String getSourceTypeInput();
```

- *Type:* java.lang.String

---

##### `targetFormatInput`<sup>Optional</sup> <a name="targetFormatInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormatInput"></a>

```java
public java.lang.String getTargetFormatInput();
```

- *Type:* java.lang.String

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetInput"></a>

```java
public java.lang.String getTargetInput();
```

- *Type:* java.lang.String

---

##### `targetTypeInput`<sup>Optional</sup> <a name="targetTypeInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetTypeInput"></a>

```java
public java.lang.String getTargetTypeInput();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `overrideOnConflict`<sup>Required</sup> <a name="overrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflict"></a>

```java
public java.lang.Boolean|IResolvable getOverrideOnConflict();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `preserveSource`<sup>Required</sup> <a name="preserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSource"></a>

```java
public java.lang.Boolean|IResolvable getPreserveSource();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sources"></a>

```java
public java.util.List<java.lang.String> getSources();
```

- *Type:* java.util.List<java.lang.String>

---

##### `sourceType`<sup>Required</sup> <a name="sourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceType"></a>

```java
public java.lang.String getSourceType();
```

- *Type:* java.lang.String

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

---

##### `targetFormat`<sup>Required</sup> <a name="targetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormat"></a>

```java
public java.lang.String getTargetFormat();
```

- *Type:* java.lang.String

---

##### `targetType`<sup>Required</sup> <a name="targetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetType"></a>

```java
public java.lang.String getTargetType();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsAttributeRemapper getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---


### EventPipelineProcessorsCategoryProcessorCategoriesList <a name="EventPipelineProcessorsCategoryProcessorCategoriesList" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsCategoryProcessorCategoriesList;

new EventPipelineProcessorsCategoryProcessorCategoriesList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get"></a>

```java
public EventPipelineProcessorsCategoryProcessorCategoriesOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.internalValue"></a>

```java
public IResolvable|java.util.List<EventPipelineProcessorsCategoryProcessorCategories> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>>

---


### EventPipelineProcessorsCategoryProcessorCategoriesOutputReference <a name="EventPipelineProcessorsCategoryProcessorCategoriesOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference;

new EventPipelineProcessorsCategoryProcessorCategoriesOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter">putFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetFilter">resetFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putFilter` <a name="putFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter"></a>

```java
public void putFilter(EventPipelineProcessorsCategoryProcessorCategoriesFilter value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

---

##### `resetFilter` <a name="resetFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetFilter"></a>

```java
public void resetFilter()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filter">filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filterInput">filterInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `filter`<sup>Required</sup> <a name="filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filter"></a>

```java
public EventPipelineFilterOutputReference getFilter();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a>

---

##### `filterInput`<sup>Optional</sup> <a name="filterInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filterInput"></a>

```java
public IResolvable|EventPipelineProcessorsCategoryProcessorCategoriesFilter getFilterInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsCategoryProcessorCategories getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>

---


### EventPipelineProcessorsCategoryProcessorOutputReference <a name="EventPipelineProcessorsCategoryProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsCategoryProcessorOutputReference;

new EventPipelineProcessorsCategoryProcessorOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories">putCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putCategories` <a name="putCategories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories"></a>

```java
public void putCategories(IResolvable|java.util.List<EventPipelineProcessorsCategoryProcessorCategories> value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories.parameter.value"></a>

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>>

---

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categories">categories</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList">EventPipelineProcessorsCategoryProcessorCategoriesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categoriesInput">categoriesInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.target">target</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `categories`<sup>Required</sup> <a name="categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categories"></a>

```java
public EventPipelineProcessorsCategoryProcessorCategoriesList getCategories();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList">EventPipelineProcessorsCategoryProcessorCategoriesList</a>

---

##### `categoriesInput`<sup>Optional</sup> <a name="categoriesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categoriesInput"></a>

```java
public IResolvable|java.util.List<EventPipelineProcessorsCategoryProcessorCategories> getCategoriesInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories">EventPipelineProcessorsCategoryProcessorCategories</a>>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.targetInput"></a>

```java
public java.lang.String getTargetInput();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsCategoryProcessor getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---


### EventPipelineProcessorsDateRemapperOutputReference <a name="EventPipelineProcessorsDateRemapperOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsDateRemapperOutputReference;

new EventPipelineProcessorsDateRemapperOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sourcesInput">sourcesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sources">sources</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `sourcesInput`<sup>Optional</sup> <a name="sourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sourcesInput"></a>

```java
public java.util.List<java.lang.String> getSourcesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `sources`<sup>Required</sup> <a name="sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sources"></a>

```java
public java.util.List<java.lang.String> getSources();
```

- *Type:* java.util.List<java.lang.String>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsDateRemapper getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---


### EventPipelineProcessorsGrokParserGrokOutputReference <a name="EventPipelineProcessorsGrokParserGrokOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsGrokParserGrokOutputReference;

new EventPipelineProcessorsGrokParserGrokOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resetSupportRules">resetSupportRules</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetSupportRules` <a name="resetSupportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resetSupportRules"></a>

```java
public void resetSupportRules()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRulesInput">matchRulesInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRulesInput">supportRulesInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRules">matchRules</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRules">supportRules</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `matchRulesInput`<sup>Optional</sup> <a name="matchRulesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRulesInput"></a>

```java
public java.lang.String getMatchRulesInput();
```

- *Type:* java.lang.String

---

##### `supportRulesInput`<sup>Optional</sup> <a name="supportRulesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRulesInput"></a>

```java
public java.lang.String getSupportRulesInput();
```

- *Type:* java.lang.String

---

##### `matchRules`<sup>Required</sup> <a name="matchRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRules"></a>

```java
public java.lang.String getMatchRules();
```

- *Type:* java.lang.String

---

##### `supportRules`<sup>Required</sup> <a name="supportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRules"></a>

```java
public java.lang.String getSupportRules();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsGrokParserGrok getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---


### EventPipelineProcessorsGrokParserOutputReference <a name="EventPipelineProcessorsGrokParserOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsGrokParserOutputReference;

new EventPipelineProcessorsGrokParserOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok">putGrok</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetName">resetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSamples">resetSamples</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSource">resetSource</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putGrok` <a name="putGrok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok"></a>

```java
public void putGrok(EventPipelineProcessorsGrokParserGrok value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetName"></a>

```java
public void resetName()
```

##### `resetSamples` <a name="resetSamples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSamples"></a>

```java
public void resetSamples()
```

##### `resetSource` <a name="resetSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSource"></a>

```java
public void resetSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grok">grok</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference">EventPipelineProcessorsGrokParserGrokOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grokInput">grokInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samplesInput">samplesInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.sourceInput">sourceInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samples">samples</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.source">source</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `grok`<sup>Required</sup> <a name="grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grok"></a>

```java
public EventPipelineProcessorsGrokParserGrokOutputReference getGrok();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference">EventPipelineProcessorsGrokParserGrokOutputReference</a>

---

##### `grokInput`<sup>Optional</sup> <a name="grokInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grokInput"></a>

```java
public IResolvable|EventPipelineProcessorsGrokParserGrok getGrokInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `samplesInput`<sup>Optional</sup> <a name="samplesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samplesInput"></a>

```java
public java.util.List<java.lang.String> getSamplesInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `sourceInput`<sup>Optional</sup> <a name="sourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.sourceInput"></a>

```java
public java.lang.String getSourceInput();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `samples`<sup>Required</sup> <a name="samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samples"></a>

```java
public java.util.List<java.lang.String> getSamples();
```

- *Type:* java.util.List<java.lang.String>

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.source"></a>

```java
public java.lang.String getSource();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsGrokParser getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---


### EventPipelineProcessorsList <a name="EventPipelineProcessorsList" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList"></a>

- *Implements:* io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsList;

new EventPipelineProcessorsList(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Boolean wrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.wrapsSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey"></a>

```java
public DynamicListTerraformIterator allWithMapKey(java.lang.String mapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* java.lang.String

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get"></a>

```java
public EventPipelineProcessorsOutputReference get(java.lang.Number index)
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get.parameter.index"></a>

- *Type:* java.lang.Number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.internalValue"></a>

```java
public IResolvable|java.util.List<EventPipelineProcessors> getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|java.util.List<<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>>

---


### EventPipelineProcessorsLookupProcessorOutputReference <a name="EventPipelineProcessorsLookupProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsLookupProcessorOutputReference;

new EventPipelineProcessorsLookupProcessorOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetDefaultLookup">resetDefaultLookup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetDefaultLookup` <a name="resetDefaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetDefaultLookup"></a>

```java
public void resetDefaultLookup()
```

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookupInput">defaultLookupInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTableInput">lookupTableInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.sourceInput">sourceInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookup">defaultLookup</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTable">lookupTable</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.source">source</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.target">target</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `defaultLookupInput`<sup>Optional</sup> <a name="defaultLookupInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookupInput"></a>

```java
public java.lang.String getDefaultLookupInput();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `lookupTableInput`<sup>Optional</sup> <a name="lookupTableInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTableInput"></a>

```java
public java.util.List<java.lang.String> getLookupTableInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `sourceInput`<sup>Optional</sup> <a name="sourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.sourceInput"></a>

```java
public java.lang.String getSourceInput();
```

- *Type:* java.lang.String

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.targetInput"></a>

```java
public java.lang.String getTargetInput();
```

- *Type:* java.lang.String

---

##### `defaultLookup`<sup>Required</sup> <a name="defaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookup"></a>

```java
public java.lang.String getDefaultLookup();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `lookupTable`<sup>Required</sup> <a name="lookupTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTable"></a>

```java
public java.util.List<java.lang.String> getLookupTable();
```

- *Type:* java.util.List<java.lang.String>

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.source"></a>

```java
public java.lang.String getSource();
```

- *Type:* java.lang.String

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsLookupProcessor getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---


### EventPipelineProcessorsOutputReference <a name="EventPipelineProcessorsOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsOutputReference;

new EventPipelineProcessorsOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute, java.lang.Number complexObjectIndex, java.lang.Boolean complexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>java.lang.Number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>java.lang.Boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* java.lang.Number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* java.lang.Boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor">putAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor">putArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper">putAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor">putCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper">putDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser">putGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor">putLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor">putReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper">putServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper">putStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor">putStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor">putVrlProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAggregationKeyProcessor">resetAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetArithmeticProcessor">resetArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAttributeRemapper">resetAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetCategoryProcessor">resetCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetDateRemapper">resetDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetGrokParser">resetGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetLookupProcessor">resetLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetReferenceTableLookupProcessor">resetReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetServiceRemapper">resetServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStatusRemapper">resetStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStringBuilderProcessor">resetStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetVrlProcessor">resetVrlProcessor</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `putAggregationKeyProcessor` <a name="putAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor"></a>

```java
public void putAggregationKeyProcessor(EventPipelineProcessorsAggregationKeyProcessor value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---

##### `putArithmeticProcessor` <a name="putArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor"></a>

```java
public void putArithmeticProcessor(EventPipelineProcessorsArithmeticProcessor value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---

##### `putAttributeRemapper` <a name="putAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper"></a>

```java
public void putAttributeRemapper(EventPipelineProcessorsAttributeRemapper value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---

##### `putCategoryProcessor` <a name="putCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor"></a>

```java
public void putCategoryProcessor(EventPipelineProcessorsCategoryProcessor value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---

##### `putDateRemapper` <a name="putDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper"></a>

```java
public void putDateRemapper(EventPipelineProcessorsDateRemapper value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---

##### `putGrokParser` <a name="putGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser"></a>

```java
public void putGrokParser(EventPipelineProcessorsGrokParser value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---

##### `putLookupProcessor` <a name="putLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor"></a>

```java
public void putLookupProcessor(EventPipelineProcessorsLookupProcessor value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---

##### `putReferenceTableLookupProcessor` <a name="putReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor"></a>

```java
public void putReferenceTableLookupProcessor(EventPipelineProcessorsReferenceTableLookupProcessor value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---

##### `putServiceRemapper` <a name="putServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper"></a>

```java
public void putServiceRemapper(EventPipelineProcessorsServiceRemapper value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

---

##### `putStatusRemapper` <a name="putStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper"></a>

```java
public void putStatusRemapper(EventPipelineProcessorsStatusRemapper value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

---

##### `putStringBuilderProcessor` <a name="putStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor"></a>

```java
public void putStringBuilderProcessor(EventPipelineProcessorsStringBuilderProcessor value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---

##### `putVrlProcessor` <a name="putVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor"></a>

```java
public void putVrlProcessor(EventPipelineProcessorsVrlProcessor value)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---

##### `resetAggregationKeyProcessor` <a name="resetAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAggregationKeyProcessor"></a>

```java
public void resetAggregationKeyProcessor()
```

##### `resetArithmeticProcessor` <a name="resetArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetArithmeticProcessor"></a>

```java
public void resetArithmeticProcessor()
```

##### `resetAttributeRemapper` <a name="resetAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAttributeRemapper"></a>

```java
public void resetAttributeRemapper()
```

##### `resetCategoryProcessor` <a name="resetCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetCategoryProcessor"></a>

```java
public void resetCategoryProcessor()
```

##### `resetDateRemapper` <a name="resetDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetDateRemapper"></a>

```java
public void resetDateRemapper()
```

##### `resetGrokParser` <a name="resetGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetGrokParser"></a>

```java
public void resetGrokParser()
```

##### `resetLookupProcessor` <a name="resetLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetLookupProcessor"></a>

```java
public void resetLookupProcessor()
```

##### `resetReferenceTableLookupProcessor` <a name="resetReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetReferenceTableLookupProcessor"></a>

```java
public void resetReferenceTableLookupProcessor()
```

##### `resetServiceRemapper` <a name="resetServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetServiceRemapper"></a>

```java
public void resetServiceRemapper()
```

##### `resetStatusRemapper` <a name="resetStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStatusRemapper"></a>

```java
public void resetStatusRemapper()
```

##### `resetStringBuilderProcessor` <a name="resetStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStringBuilderProcessor"></a>

```java
public void resetStringBuilderProcessor()
```

##### `resetVrlProcessor` <a name="resetVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetVrlProcessor"></a>

```java
public void resetVrlProcessor()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessor">aggregationKeyProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference">EventPipelineProcessorsAggregationKeyProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessor">arithmeticProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference">EventPipelineProcessorsArithmeticProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapper">attributeRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference">EventPipelineProcessorsAttributeRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessor">categoryProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference">EventPipelineProcessorsCategoryProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapper">dateRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParser">grokParser</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference">EventPipelineProcessorsGrokParserOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessor">lookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference">EventPipelineProcessorsLookupProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessor">referenceTableLookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference">EventPipelineProcessorsReferenceTableLookupProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapper">serviceRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapper">statusRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessor">stringBuilderProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference">EventPipelineProcessorsStringBuilderProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessor">vrlProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference">EventPipelineProcessorsVrlProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessorInput">aggregationKeyProcessorInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessorInput">arithmeticProcessorInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapperInput">attributeRemapperInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessorInput">categoryProcessorInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapperInput">dateRemapperInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParserInput">grokParserInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessorInput">lookupProcessorInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessorInput">referenceTableLookupProcessorInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapperInput">serviceRemapperInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapperInput">statusRemapperInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessorInput">stringBuilderProcessorInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessorInput">vrlProcessorInput</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `aggregationKeyProcessor`<sup>Required</sup> <a name="aggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessor"></a>

```java
public EventPipelineProcessorsAggregationKeyProcessorOutputReference getAggregationKeyProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference">EventPipelineProcessorsAggregationKeyProcessorOutputReference</a>

---

##### `arithmeticProcessor`<sup>Required</sup> <a name="arithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessor"></a>

```java
public EventPipelineProcessorsArithmeticProcessorOutputReference getArithmeticProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference">EventPipelineProcessorsArithmeticProcessorOutputReference</a>

---

##### `attributeRemapper`<sup>Required</sup> <a name="attributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapper"></a>

```java
public EventPipelineProcessorsAttributeRemapperOutputReference getAttributeRemapper();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference">EventPipelineProcessorsAttributeRemapperOutputReference</a>

---

##### `categoryProcessor`<sup>Required</sup> <a name="categoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessor"></a>

```java
public EventPipelineProcessorsCategoryProcessorOutputReference getCategoryProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference">EventPipelineProcessorsCategoryProcessorOutputReference</a>

---

##### `dateRemapper`<sup>Required</sup> <a name="dateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapper"></a>

```java
public EventPipelineProcessorsDateRemapperOutputReference getDateRemapper();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `grokParser`<sup>Required</sup> <a name="grokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParser"></a>

```java
public EventPipelineProcessorsGrokParserOutputReference getGrokParser();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference">EventPipelineProcessorsGrokParserOutputReference</a>

---

##### `lookupProcessor`<sup>Required</sup> <a name="lookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessor"></a>

```java
public EventPipelineProcessorsLookupProcessorOutputReference getLookupProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference">EventPipelineProcessorsLookupProcessorOutputReference</a>

---

##### `referenceTableLookupProcessor`<sup>Required</sup> <a name="referenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessor"></a>

```java
public EventPipelineProcessorsReferenceTableLookupProcessorOutputReference getReferenceTableLookupProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference">EventPipelineProcessorsReferenceTableLookupProcessorOutputReference</a>

---

##### `serviceRemapper`<sup>Required</sup> <a name="serviceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapper"></a>

```java
public EventPipelineProcessorsDateRemapperOutputReference getServiceRemapper();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `statusRemapper`<sup>Required</sup> <a name="statusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapper"></a>

```java
public EventPipelineProcessorsDateRemapperOutputReference getStatusRemapper();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `stringBuilderProcessor`<sup>Required</sup> <a name="stringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessor"></a>

```java
public EventPipelineProcessorsStringBuilderProcessorOutputReference getStringBuilderProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference">EventPipelineProcessorsStringBuilderProcessorOutputReference</a>

---

##### `vrlProcessor`<sup>Required</sup> <a name="vrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessor"></a>

```java
public EventPipelineProcessorsVrlProcessorOutputReference getVrlProcessor();
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference">EventPipelineProcessorsVrlProcessorOutputReference</a>

---

##### `aggregationKeyProcessorInput`<sup>Optional</sup> <a name="aggregationKeyProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessorInput"></a>

```java
public IResolvable|EventPipelineProcessorsAggregationKeyProcessor getAggregationKeyProcessorInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---

##### `arithmeticProcessorInput`<sup>Optional</sup> <a name="arithmeticProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessorInput"></a>

```java
public IResolvable|EventPipelineProcessorsArithmeticProcessor getArithmeticProcessorInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---

##### `attributeRemapperInput`<sup>Optional</sup> <a name="attributeRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapperInput"></a>

```java
public IResolvable|EventPipelineProcessorsAttributeRemapper getAttributeRemapperInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---

##### `categoryProcessorInput`<sup>Optional</sup> <a name="categoryProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessorInput"></a>

```java
public IResolvable|EventPipelineProcessorsCategoryProcessor getCategoryProcessorInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---

##### `dateRemapperInput`<sup>Optional</sup> <a name="dateRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapperInput"></a>

```java
public IResolvable|EventPipelineProcessorsDateRemapper getDateRemapperInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---

##### `grokParserInput`<sup>Optional</sup> <a name="grokParserInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParserInput"></a>

```java
public IResolvable|EventPipelineProcessorsGrokParser getGrokParserInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---

##### `lookupProcessorInput`<sup>Optional</sup> <a name="lookupProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessorInput"></a>

```java
public IResolvable|EventPipelineProcessorsLookupProcessor getLookupProcessorInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---

##### `referenceTableLookupProcessorInput`<sup>Optional</sup> <a name="referenceTableLookupProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessorInput"></a>

```java
public IResolvable|EventPipelineProcessorsReferenceTableLookupProcessor getReferenceTableLookupProcessorInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---

##### `serviceRemapperInput`<sup>Optional</sup> <a name="serviceRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapperInput"></a>

```java
public IResolvable|EventPipelineProcessorsServiceRemapper getServiceRemapperInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

---

##### `statusRemapperInput`<sup>Optional</sup> <a name="statusRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapperInput"></a>

```java
public IResolvable|EventPipelineProcessorsStatusRemapper getStatusRemapperInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

---

##### `stringBuilderProcessorInput`<sup>Optional</sup> <a name="stringBuilderProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessorInput"></a>

```java
public IResolvable|EventPipelineProcessorsStringBuilderProcessor getStringBuilderProcessorInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---

##### `vrlProcessorInput`<sup>Optional</sup> <a name="vrlProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessorInput"></a>

```java
public IResolvable|EventPipelineProcessorsVrlProcessor getVrlProcessorInput();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessors getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors">EventPipelineProcessors</a>

---


### EventPipelineProcessorsReferenceTableLookupProcessorOutputReference <a name="EventPipelineProcessorsReferenceTableLookupProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference;

new EventPipelineProcessorsReferenceTableLookupProcessorOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTableInput">lookupEnrichmentTableInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.sourceInput">sourceInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTable">lookupEnrichmentTable</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.source">source</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.target">target</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `lookupEnrichmentTableInput`<sup>Optional</sup> <a name="lookupEnrichmentTableInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTableInput"></a>

```java
public java.lang.String getLookupEnrichmentTableInput();
```

- *Type:* java.lang.String

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `sourceInput`<sup>Optional</sup> <a name="sourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.sourceInput"></a>

```java
public java.lang.String getSourceInput();
```

- *Type:* java.lang.String

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.targetInput"></a>

```java
public java.lang.String getTargetInput();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `lookupEnrichmentTable`<sup>Required</sup> <a name="lookupEnrichmentTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTable"></a>

```java
public java.lang.String getLookupEnrichmentTable();
```

- *Type:* java.lang.String

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `source`<sup>Required</sup> <a name="source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.source"></a>

```java
public java.lang.String getSource();
```

- *Type:* java.lang.String

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsReferenceTableLookupProcessor getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---


### EventPipelineProcessorsStringBuilderProcessorOutputReference <a name="EventPipelineProcessorsStringBuilderProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference;

new EventPipelineProcessorsStringBuilderProcessorOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsReplaceMissing">resetIsReplaceMissing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetIsReplaceMissing` <a name="resetIsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsReplaceMissing"></a>

```java
public void resetIsReplaceMissing()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissingInput">isReplaceMissingInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.targetInput">targetInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.templateInput">templateInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissing">isReplaceMissing</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.target">target</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.template">template</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `isReplaceMissingInput`<sup>Optional</sup> <a name="isReplaceMissingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissingInput"></a>

```java
public java.lang.Boolean|IResolvable getIsReplaceMissingInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `targetInput`<sup>Optional</sup> <a name="targetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.targetInput"></a>

```java
public java.lang.String getTargetInput();
```

- *Type:* java.lang.String

---

##### `templateInput`<sup>Optional</sup> <a name="templateInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.templateInput"></a>

```java
public java.lang.String getTemplateInput();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `isReplaceMissing`<sup>Required</sup> <a name="isReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissing"></a>

```java
public java.lang.Boolean|IResolvable getIsReplaceMissing();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `target`<sup>Required</sup> <a name="target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

---

##### `template`<sup>Required</sup> <a name="template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.template"></a>

```java
public java.lang.String getTemplate();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsStringBuilderProcessor getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---


### EventPipelineProcessorsVrlProcessorOutputReference <a name="EventPipelineProcessorsVrlProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference"></a>

- *Implements:* io.cdktn.cdktn.IInterpolatingParent, io.cdktn.cdktn.IResolvable, io.cdktn.cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer"></a>

```java
import io.cdktn.providers.datadog.event_pipeline.EventPipelineProcessorsVrlProcessorOutputReference;

new EventPipelineProcessorsVrlProcessorOutputReference(IInterpolatingParent terraformResource, java.lang.String terraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>io.cdktn.cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>java.lang.String</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* io.cdktn.cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetIsEnabled">resetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetName">resetName</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.computeFqn"></a>

```java
public java.lang.String computeFqn()
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String property)
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* java.lang.String

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve"></a>

```java
public java.lang.Object resolve(IResolveContext _context)
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* io.cdktn.cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.toString"></a>

```java
public java.lang.String toString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `resetIsEnabled` <a name="resetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetIsEnabled"></a>

```java
public void resetIsEnabled()
```

##### `resetName` <a name="resetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetName"></a>

```java
public void resetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.creationStack">creationStack</a></code> | <code>java.util.List<java.lang.String></code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabledInput">isEnabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.nameInput">nameInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.scriptInput">scriptInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabled">isEnabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.script">script</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.internalValue">internalValue</a></code> | <code>io.cdktn.cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.creationStack"></a>

```java
public java.util.List<java.lang.String> getCreationStack();
```

- *Type:* java.util.List<java.lang.String>

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `isEnabledInput`<sup>Optional</sup> <a name="isEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabledInput"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.nameInput"></a>

```java
public java.lang.String getNameInput();
```

- *Type:* java.lang.String

---

##### `scriptInput`<sup>Optional</sup> <a name="scriptInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.scriptInput"></a>

```java
public java.lang.String getScriptInput();
```

- *Type:* java.lang.String

---

##### `isEnabled`<sup>Required</sup> <a name="isEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabled"></a>

```java
public java.lang.Boolean|IResolvable getIsEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

##### `script`<sup>Required</sup> <a name="script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.script"></a>

```java
public java.lang.String getScript();
```

- *Type:* java.lang.String

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.internalValue"></a>

```java
public IResolvable|EventPipelineProcessorsVrlProcessor getInternalValue();
```

- *Type:* io.cdktn.cdktn.IResolvable|<a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---



