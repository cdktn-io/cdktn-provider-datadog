# `aiGatewayBudget` Submodule <a name="`aiGatewayBudget` Submodule" id="@cdktn/provider-datadog.aiGatewayBudget"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayBudget <a name="AiGatewayBudget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget | datadog_ai_gateway_budget}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayBudget(Construct Scope, string Id, AiGatewayBudgetConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig">AiGatewayBudgetConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig">AiGatewayBudgetConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector">PutSelector</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetApplyToCurrentPeriod">ResetApplyToCurrentPeriod</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetEnabled">ResetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetSelector">ResetSelector</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTeamId">ResetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetUserId">ResetUserId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetWarningThreshold">ResetWarningThreshold</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutSelector` <a name="PutSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector"></a>

```csharp
private void PutSelector(IResolvable|AiGatewayBudgetSelector[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]

---

##### `ResetApplyToCurrentPeriod` <a name="ResetApplyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetApplyToCurrentPeriod"></a>

```csharp
private void ResetApplyToCurrentPeriod()
```

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetEnabled"></a>

```csharp
private void ResetEnabled()
```

##### `ResetSelector` <a name="ResetSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetSelector"></a>

```csharp
private void ResetSelector()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTags"></a>

```csharp
private void ResetTags()
```

##### `ResetTeamId` <a name="ResetTeamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTeamId"></a>

```csharp
private void ResetTeamId()
```

##### `ResetUserId` <a name="ResetUserId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetUserId"></a>

```csharp
private void ResetUserId()
```

##### `ResetWarningThreshold` <a name="ResetWarningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetWarningThreshold"></a>

```csharp
private void ResetWarningThreshold()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayBudget.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayBudget.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayBudget.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayBudget.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayBudget to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayBudget that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayBudget to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.monitorId">MonitorId</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selector">Selector</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList">AiGatewayBudgetSelectorList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriodInput">ApplyToCurrentPeriodInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocentsInput">CapacityMicrocentsInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcementInput">EnforcementInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selectorInput">SelectorInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tagsInput">TagsInput</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamIdInput">TeamIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userIdInput">UserIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThresholdInput">WarningThresholdInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicyInput">WindowPolicyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriod">ApplyToCurrentPeriod</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocents">CapacityMicrocents</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcement">Enforcement</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamId">TeamId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userId">UserId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThreshold">WarningThreshold</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicy">WindowPolicy</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `MonitorId`<sup>Required</sup> <a name="MonitorId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.monitorId"></a>

```csharp
public double MonitorId { get; }
```

- *Type:* double

---

##### `Selector`<sup>Required</sup> <a name="Selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selector"></a>

```csharp
public AiGatewayBudgetSelectorList Selector { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList">AiGatewayBudgetSelectorList</a>

---

##### `ApplyToCurrentPeriodInput`<sup>Optional</sup> <a name="ApplyToCurrentPeriodInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriodInput"></a>

```csharp
public bool|IResolvable ApplyToCurrentPeriodInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `CapacityMicrocentsInput`<sup>Optional</sup> <a name="CapacityMicrocentsInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocentsInput"></a>

```csharp
public double CapacityMicrocentsInput { get; }
```

- *Type:* double

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `EnforcementInput`<sup>Optional</sup> <a name="EnforcementInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcementInput"></a>

```csharp
public string EnforcementInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SelectorInput`<sup>Optional</sup> <a name="SelectorInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selectorInput"></a>

```csharp
public IResolvable|AiGatewayBudgetSelector[] SelectorInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tagsInput"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> TagsInput { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `TeamIdInput`<sup>Optional</sup> <a name="TeamIdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamIdInput"></a>

```csharp
public string TeamIdInput { get; }
```

- *Type:* string

---

##### `UserIdInput`<sup>Optional</sup> <a name="UserIdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userIdInput"></a>

```csharp
public string UserIdInput { get; }
```

- *Type:* string

---

##### `WarningThresholdInput`<sup>Optional</sup> <a name="WarningThresholdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThresholdInput"></a>

```csharp
public double WarningThresholdInput { get; }
```

- *Type:* double

---

##### `WindowPolicyInput`<sup>Optional</sup> <a name="WindowPolicyInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicyInput"></a>

```csharp
public string WindowPolicyInput { get; }
```

- *Type:* string

---

##### `ApplyToCurrentPeriod`<sup>Required</sup> <a name="ApplyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriod"></a>

```csharp
public bool|IResolvable ApplyToCurrentPeriod { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `CapacityMicrocents`<sup>Required</sup> <a name="CapacityMicrocents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocents"></a>

```csharp
public double CapacityMicrocents { get; }
```

- *Type:* double

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enforcement`<sup>Required</sup> <a name="Enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcement"></a>

```csharp
public string Enforcement { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `TeamId`<sup>Required</sup> <a name="TeamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamId"></a>

```csharp
public string TeamId { get; }
```

- *Type:* string

---

##### `UserId`<sup>Required</sup> <a name="UserId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userId"></a>

```csharp
public string UserId { get; }
```

- *Type:* string

---

##### `WarningThreshold`<sup>Required</sup> <a name="WarningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThreshold"></a>

```csharp
public double WarningThreshold { get; }
```

- *Type:* double

---

##### `WindowPolicy`<sup>Required</sup> <a name="WindowPolicy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicy"></a>

```csharp
public string WindowPolicy { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayBudgetConfig <a name="AiGatewayBudgetConfig" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayBudgetConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    double CapacityMicrocents,
    string Enforcement,
    string Name,
    string WindowPolicy,
    bool|IResolvable ApplyToCurrentPeriod = null,
    bool|IResolvable Enabled = null,
    IResolvable|AiGatewayBudgetSelector[] Selector = null,
    System.Collections.Generic.IDictionary<string, string> Tags = null,
    string TeamId = null,
    string UserId = null,
    double WarningThreshold = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.capacityMicrocents">CapacityMicrocents</a></code> | <code>double</code> | Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enforcement">Enforcement</a></code> | <code>string</code> | Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.name">Name</a></code> | <code>string</code> | Name of the budget. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.windowPolicy">WindowPolicy</a></code> | <code>string</code> | UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.applyToCurrentPeriod">ApplyToCurrentPeriod</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether a change to `capacity_microcents` also applies to the current period. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether the budget is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.selector">Selector</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]</code> | Dimension rules that make this budget a template budget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.teamId">TeamId</a></code> | <code>string</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.userId">UserId</a></code> | <code>string</code> | UUID of a Datadog user. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.warningThreshold">WarningThreshold</a></code> | <code>double</code> | Fraction of capacity that triggers a warning from the budget's monitor. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `CapacityMicrocents`<sup>Required</sup> <a name="CapacityMicrocents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.capacityMicrocents"></a>

```csharp
public double CapacityMicrocents { get; set; }
```

- *Type:* double

Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents.

A change applies from the next period unless `apply_to_current_period` is `true`. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#capacity_microcents | AiGatewayBudget#capacity_microcents}

---

##### `Enforcement`<sup>Required</sup> <a name="Enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enforcement"></a>

```csharp
public string Enforcement { get; set; }
```

- *Type:* string

Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enforcement | AiGatewayBudget#enforcement}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Name of the budget. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#name | AiGatewayBudget#name}

---

##### `WindowPolicy`<sup>Required</sup> <a name="WindowPolicy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.windowPolicy"></a>

```csharp
public string WindowPolicy { get; set; }
```

- *Type:* string

UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#window_policy | AiGatewayBudget#window_policy}

---

##### `ApplyToCurrentPeriod`<sup>Optional</sup> <a name="ApplyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.applyToCurrentPeriod"></a>

```csharp
public bool|IResolvable ApplyToCurrentPeriod { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether a change to `capacity_microcents` also applies to the current period.

When `false`, the current period keeps its capacity. Not supported for budgets with a `selector`. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#apply_to_current_period | AiGatewayBudget#apply_to_current_period}

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether the budget is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enabled | AiGatewayBudget#enabled}

---

##### `Selector`<sup>Optional</sup> <a name="Selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.selector"></a>

```csharp
public IResolvable|AiGatewayBudgetSelector[] Selector { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]

Dimension rules that make this budget a template budget.

Each combination of values for the dimensions with `per_value = true` gets its own budget instance, and each request counts toward the instance that matches its values. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#selector | AiGatewayBudget#selector}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the budget when it has all of these tags. Keys must be lowercase. Changing them replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#tags | AiGatewayBudget#tags}

---

##### `TeamId`<sup>Optional</sup> <a name="TeamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.teamId"></a>

```csharp
public string TeamId { get; set; }
```

- *Type:* string

UUID of a Datadog Team.

When set, only requests attributed to this team count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#team_id | AiGatewayBudget#team_id}

---

##### `UserId`<sup>Optional</sup> <a name="UserId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.userId"></a>

```csharp
public string UserId { get; set; }
```

- *Type:* string

UUID of a Datadog user.

When set, only this user's requests count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#user_id | AiGatewayBudget#user_id}

---

##### `WarningThreshold`<sup>Optional</sup> <a name="WarningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.warningThreshold"></a>

```csharp
public double WarningThreshold { get; set; }
```

- *Type:* double

Fraction of capacity that triggers a warning from the budget's monitor.

Must be greater than 0 and at most 1. Defaults to `0.9`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#warning_threshold | AiGatewayBudget#warning_threshold}

---

### AiGatewayBudgetSelector <a name="AiGatewayBudgetSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayBudgetSelector {
    string Dim,
    bool|IResolvable PerValue = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.dim">Dim</a></code> | <code>string</code> | Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.perValue">PerValue</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether each matched value gets its own budget instance. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.values">Values</a></code> | <code>string[]</code> | Values the dimension must have. Omit to match any value, including requests that don't have the dimension. |

---

##### `Dim`<sup>Required</sup> <a name="Dim" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.dim"></a>

```csharp
public string Dim { get; set; }
```

- *Type:* string

Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#dim | AiGatewayBudget#dim}

---

##### `PerValue`<sup>Optional</sup> <a name="PerValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.perValue"></a>

```csharp
public bool|IResolvable PerValue { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether each matched value gets its own budget instance.

When `false`, spend is pooled across all matched values. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#per_value | AiGatewayBudget#per_value}

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Values the dimension must have. Omit to match any value, including requests that don't have the dimension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#values | AiGatewayBudget#values}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayBudgetSelectorList <a name="AiGatewayBudgetSelectorList" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayBudgetSelectorList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get"></a>

```csharp
private AiGatewayBudgetSelectorOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.internalValue"></a>

```csharp
public IResolvable|AiGatewayBudgetSelector[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>[]

---


### AiGatewayBudgetSelectorOutputReference <a name="AiGatewayBudgetSelectorOutputReference" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayBudgetSelectorOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetPerValue">ResetPerValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetValues">ResetValues</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetPerValue` <a name="ResetPerValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetPerValue"></a>

```csharp
private void ResetPerValue()
```

##### `ResetValues` <a name="ResetValues" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetValues"></a>

```csharp
private void ResetValues()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dimInput">DimInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValueInput">PerValueInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.valuesInput">ValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dim">Dim</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValue">PerValue</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DimInput`<sup>Optional</sup> <a name="DimInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dimInput"></a>

```csharp
public string DimInput { get; }
```

- *Type:* string

---

##### `PerValueInput`<sup>Optional</sup> <a name="PerValueInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValueInput"></a>

```csharp
public bool|IResolvable PerValueInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.valuesInput"></a>

```csharp
public string[] ValuesInput { get; }
```

- *Type:* string[]

---

##### `Dim`<sup>Required</sup> <a name="Dim" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dim"></a>

```csharp
public string Dim { get; }
```

- *Type:* string

---

##### `PerValue`<sup>Required</sup> <a name="PerValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValue"></a>

```csharp
public bool|IResolvable PerValue { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.internalValue"></a>

```csharp
public IResolvable|AiGatewayBudgetSelector InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector">AiGatewayBudgetSelector</a>

---



