# `telemetryQuota` Submodule <a name="`telemetryQuota` Submodule" id="@cdktn/provider-datadog.telemetryQuota"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### TelemetryQuota <a name="TelemetryQuota" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota | datadog_telemetry_quota}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new TelemetryQuota(Construct Scope, string Id, TelemetryQuotaConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig">TelemetryQuotaConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig">TelemetryQuotaConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds">PutNotificationThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetDroppingThreshold">ResetDroppingThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetEnabled">ResetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetNotificationThresholds">ResetNotificationThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingThreshold">ResetSamplingThreshold</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutNotificationThresholds` <a name="PutNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds"></a>

```csharp
private void PutNotificationThresholds(IResolvable|TelemetryQuotaNotificationThresholds[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>[]

---

##### `ResetDroppingThreshold` <a name="ResetDroppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetDroppingThreshold"></a>

```csharp
private void ResetDroppingThreshold()
```

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetEnabled"></a>

```csharp
private void ResetEnabled()
```

##### `ResetNotificationThresholds` <a name="ResetNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetNotificationThresholds"></a>

```csharp
private void ResetNotificationThresholds()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingRate"></a>

```csharp
private void ResetSamplingRate()
```

##### `ResetSamplingThreshold` <a name="ResetSamplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingThreshold"></a>

```csharp
private void ResetSamplingThreshold()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a TelemetryQuota resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

TelemetryQuota.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

TelemetryQuota.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

TelemetryQuota.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

TelemetryQuota.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a TelemetryQuota resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the TelemetryQuota to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing TelemetryQuota that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the TelemetryQuota to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdAt">CreatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdBy">CreatedBy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholds">NotificationThresholds</a></code> | <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList">TelemetryQuotaNotificationThresholdsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThresholdInput">DroppingThresholdInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularityInput">GranularityInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limitInput">LimitInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholdsInput">NotificationThresholdsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.originInput">OriginInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRateInput">SamplingRateInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThresholdInput">SamplingThresholdInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThreshold">DroppingThreshold</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularity">Granularity</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limit">Limit</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.origin">Origin</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRate">SamplingRate</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThreshold">SamplingThreshold</a></code> | <code>double</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdAt"></a>

```csharp
public string CreatedAt { get; }
```

- *Type:* string

---

##### `CreatedBy`<sup>Required</sup> <a name="CreatedBy" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdBy"></a>

```csharp
public string CreatedBy { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `NotificationThresholds`<sup>Required</sup> <a name="NotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholds"></a>

```csharp
public TelemetryQuotaNotificationThresholdsList NotificationThresholds { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList">TelemetryQuotaNotificationThresholdsList</a>

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `DroppingThresholdInput`<sup>Optional</sup> <a name="DroppingThresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThresholdInput"></a>

```csharp
public double DroppingThresholdInput { get; }
```

- *Type:* double

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `GranularityInput`<sup>Optional</sup> <a name="GranularityInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularityInput"></a>

```csharp
public string GranularityInput { get; }
```

- *Type:* string

---

##### `LimitInput`<sup>Optional</sup> <a name="LimitInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limitInput"></a>

```csharp
public double LimitInput { get; }
```

- *Type:* double

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `NotificationThresholdsInput`<sup>Optional</sup> <a name="NotificationThresholdsInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholdsInput"></a>

```csharp
public IResolvable|TelemetryQuotaNotificationThresholds[] NotificationThresholdsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>[]

---

##### `OriginInput`<sup>Optional</sup> <a name="OriginInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.originInput"></a>

```csharp
public string OriginInput { get; }
```

- *Type:* string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRateInput"></a>

```csharp
public double SamplingRateInput { get; }
```

- *Type:* double

---

##### `SamplingThresholdInput`<sup>Optional</sup> <a name="SamplingThresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThresholdInput"></a>

```csharp
public double SamplingThresholdInput { get; }
```

- *Type:* double

---

##### `DroppingThreshold`<sup>Required</sup> <a name="DroppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThreshold"></a>

```csharp
public double DroppingThreshold { get; }
```

- *Type:* double

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Granularity`<sup>Required</sup> <a name="Granularity" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularity"></a>

```csharp
public string Granularity { get; }
```

- *Type:* string

---

##### `Limit`<sup>Required</sup> <a name="Limit" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limit"></a>

```csharp
public double Limit { get; }
```

- *Type:* double

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Origin`<sup>Required</sup> <a name="Origin" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.origin"></a>

```csharp
public string Origin { get; }
```

- *Type:* string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRate"></a>

```csharp
public double SamplingRate { get; }
```

- *Type:* double

---

##### `SamplingThreshold`<sup>Required</sup> <a name="SamplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThreshold"></a>

```csharp
public double SamplingThreshold { get; }
```

- *Type:* double

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### TelemetryQuotaConfig <a name="TelemetryQuotaConfig" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new TelemetryQuotaConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Granularity,
    double Limit,
    string Name,
    string Origin,
    double DroppingThreshold = null,
    bool|IResolvable Enabled = null,
    IResolvable|TelemetryQuotaNotificationThresholds[] NotificationThresholds = null,
    double SamplingRate = null,
    double SamplingThreshold = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.granularity">Granularity</a></code> | <code>string</code> | The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.limit">Limit</a></code> | <code>double</code> | The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.name">Name</a></code> | <code>string</code> | The name of the quota. At most 200 characters. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.origin">Origin</a></code> | <code>string</code> | The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.droppingThreshold">DroppingThreshold</a></code> | <code>double</code> | The percentage of the limit above which all events are dropped. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether the quota is enforced. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.notificationThresholds">NotificationThresholds</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>[]</code> | The usage percentages at which notifications are sent, and the targets that receive them. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingRate">SamplingRate</a></code> | <code>double</code> | The percentage of events to keep while the quota is sampling. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingThreshold">SamplingThreshold</a></code> | <code>double</code> | The percentage of the limit above which events are sampled. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Granularity`<sup>Required</sup> <a name="Granularity" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.granularity"></a>

```csharp
public string Granularity { get; set; }
```

- *Type:* string

The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#granularity | TelemetryQuota#granularity}

---

##### `Limit`<sup>Required</sup> <a name="Limit" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.limit"></a>

```csharp
public double Limit { get; set; }
```

- *Type:* double

The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#limit | TelemetryQuota#limit}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

The name of the quota. At most 200 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#name | TelemetryQuota#name}

---

##### `Origin`<sup>Required</sup> <a name="Origin" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.origin"></a>

```csharp
public string Origin { get; set; }
```

- *Type:* string

The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#origin | TelemetryQuota#origin}

---

##### `DroppingThreshold`<sup>Optional</sup> <a name="DroppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.droppingThreshold"></a>

```csharp
public double DroppingThreshold { get; set; }
```

- *Type:* double

The percentage of the limit above which all events are dropped.

Must be greater than `sampling_threshold` when both are set. Removing it turns dropping off. Value must be between 1 and 150.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#dropping_threshold | TelemetryQuota#dropping_threshold}

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether the quota is enforced. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#enabled | TelemetryQuota#enabled}

---

##### `NotificationThresholds`<sup>Optional</sup> <a name="NotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.notificationThresholds"></a>

```csharp
public IResolvable|TelemetryQuotaNotificationThresholds[] NotificationThresholds { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>[]

The usage percentages at which notifications are sent, and the targets that receive them.

Updating this list replaces all of the quota's notification thresholds. At most 10 thresholds, each unique.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#notification_thresholds | TelemetryQuota#notification_thresholds}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingRate"></a>

```csharp
public double SamplingRate { get; set; }
```

- *Type:* double

The percentage of events to keep while the quota is sampling.

Must be set together with `sampling_threshold`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 99.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_rate | TelemetryQuota#sampling_rate}

---

##### `SamplingThreshold`<sup>Optional</sup> <a name="SamplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingThreshold"></a>

```csharp
public double SamplingThreshold { get; set; }
```

- *Type:* double

The percentage of the limit above which events are sampled.

Must be set together with `sampling_rate`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 149.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_threshold | TelemetryQuota#sampling_threshold}

---

### TelemetryQuotaNotificationThresholds <a name="TelemetryQuotaNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new TelemetryQuotaNotificationThresholds {
    string[] Targets,
    double Threshold
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.targets">Targets</a></code> | <code>string[]</code> | The notification targets, such as `@user@example.com` or `@slack-channel`. Between 1 and 10 targets, each at most 200 characters. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.threshold">Threshold</a></code> | <code>double</code> | The percentage of the quota limit at which notifications are sent. Value must be between 0 and 150. |

---

##### `Targets`<sup>Required</sup> <a name="Targets" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.targets"></a>

```csharp
public string[] Targets { get; set; }
```

- *Type:* string[]

The notification targets, such as `@user@example.com` or `@slack-channel`. Between 1 and 10 targets, each at most 200 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#targets | TelemetryQuota#targets}

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.threshold"></a>

```csharp
public double Threshold { get; set; }
```

- *Type:* double

The percentage of the quota limit at which notifications are sent. Value must be between 0 and 150.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#threshold | TelemetryQuota#threshold}

---

## Classes <a name="Classes" id="Classes"></a>

### TelemetryQuotaNotificationThresholdsList <a name="TelemetryQuotaNotificationThresholdsList" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new TelemetryQuotaNotificationThresholdsList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get"></a>

```csharp
private TelemetryQuotaNotificationThresholdsOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.internalValue"></a>

```csharp
public IResolvable|TelemetryQuotaNotificationThresholds[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>[]

---


### TelemetryQuotaNotificationThresholdsOutputReference <a name="TelemetryQuotaNotificationThresholdsOutputReference" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new TelemetryQuotaNotificationThresholdsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targetsInput">TargetsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.thresholdInput">ThresholdInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targets">Targets</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.threshold">Threshold</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `TargetsInput`<sup>Optional</sup> <a name="TargetsInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targetsInput"></a>

```csharp
public string[] TargetsInput { get; }
```

- *Type:* string[]

---

##### `ThresholdInput`<sup>Optional</sup> <a name="ThresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.thresholdInput"></a>

```csharp
public double ThresholdInput { get; }
```

- *Type:* double

---

##### `Targets`<sup>Required</sup> <a name="Targets" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targets"></a>

```csharp
public string[] Targets { get; }
```

- *Type:* string[]

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.threshold"></a>

```csharp
public double Threshold { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|TelemetryQuotaNotificationThresholds InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds">TelemetryQuotaNotificationThresholds</a>

---



