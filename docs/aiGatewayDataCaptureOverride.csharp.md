# `aiGatewayDataCaptureOverride` Submodule <a name="`aiGatewayDataCaptureOverride` Submodule" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayDataCaptureOverride <a name="AiGatewayDataCaptureOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override | datadog_ai_gateway_data_capture_override}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayDataCaptureOverride(Construct Scope, string Id, AiGatewayDataCaptureOverrideConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig">AiGatewayDataCaptureOverrideConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig">AiGatewayDataCaptureOverrideConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture">ResetConfirmFullCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture">ResetMetadataCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId">ResetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId">ResetUserId</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetConfirmFullCapture` <a name="ResetConfirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture"></a>

```csharp
private void ResetConfirmFullCapture()
```

##### `ResetMetadataCapture` <a name="ResetMetadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture"></a>

```csharp
private void ResetMetadataCapture()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags"></a>

```csharp
private void ResetTags()
```

##### `ResetTeamId` <a name="ResetTeamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId"></a>

```csharp
private void ResetTeamId()
```

##### `ResetUserId` <a name="ResetUserId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId"></a>

```csharp
private void ResetUserId()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayDataCaptureOverride.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayDataCaptureOverride.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayDataCaptureOverride.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayDataCaptureOverride.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayDataCaptureOverride to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayDataCaptureOverride that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayDataCaptureOverride to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision">Revision</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput">ConfirmFullCaptureInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput">MetadataCaptureInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput">ModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput">TagsInput</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput">TeamIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput">UserIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture">ConfirmFullCapture</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture">MetadataCapture</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode">Mode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId">TeamId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId">UserId</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Revision`<sup>Required</sup> <a name="Revision" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision"></a>

```csharp
public double Revision { get; }
```

- *Type:* double

---

##### `ConfirmFullCaptureInput`<sup>Optional</sup> <a name="ConfirmFullCaptureInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput"></a>

```csharp
public bool|IResolvable ConfirmFullCaptureInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `MetadataCaptureInput`<sup>Optional</sup> <a name="MetadataCaptureInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput"></a>

```csharp
public string[] MetadataCaptureInput { get; }
```

- *Type:* string[]

---

##### `ModeInput`<sup>Optional</sup> <a name="ModeInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput"></a>

```csharp
public string ModeInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> TagsInput { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `TeamIdInput`<sup>Optional</sup> <a name="TeamIdInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput"></a>

```csharp
public string TeamIdInput { get; }
```

- *Type:* string

---

##### `UserIdInput`<sup>Optional</sup> <a name="UserIdInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput"></a>

```csharp
public string UserIdInput { get; }
```

- *Type:* string

---

##### `ConfirmFullCapture`<sup>Required</sup> <a name="ConfirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture"></a>

```csharp
public bool|IResolvable ConfirmFullCapture { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `MetadataCapture`<sup>Required</sup> <a name="MetadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture"></a>

```csharp
public string[] MetadataCapture { get; }
```

- *Type:* string[]

---

##### `Mode`<sup>Required</sup> <a name="Mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode"></a>

```csharp
public string Mode { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `TeamId`<sup>Required</sup> <a name="TeamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId"></a>

```csharp
public string TeamId { get; }
```

- *Type:* string

---

##### `UserId`<sup>Required</sup> <a name="UserId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId"></a>

```csharp
public string UserId { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayDataCaptureOverrideConfig <a name="AiGatewayDataCaptureOverrideConfig" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayDataCaptureOverrideConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Mode,
    string Name,
    bool|IResolvable ConfirmFullCapture = null,
    string[] MetadataCapture = null,
    System.Collections.Generic.IDictionary<string, string> Tags = null,
    string TeamId = null,
    string UserId = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode">Mode</a></code> | <code>string</code> | Data capture mode for matching requests. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name">Name</a></code> | <code>string</code> | Display name of the override. Names need not be unique. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture">ConfirmFullCapture</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture">MetadataCapture</a></code> | <code>string[]</code> | Items that Metadata-only capture adds to matching spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Request tags the override matches, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId">TeamId</a></code> | <code>string</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId">UserId</a></code> | <code>string</code> | UUID of a Datadog user. When set, the override matches requests from this user. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Mode`<sup>Required</sup> <a name="Mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode"></a>

```csharp
public string Mode { get; set; }
```

- *Type:* string

Data capture mode for matching requests.

`metadata_only` records request metadata without prompt or completion content; `full_capture` also records content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#mode | AiGatewayDataCaptureOverride#mode}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Display name of the override. Names need not be unique. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#name | AiGatewayDataCaptureOverride#name}

---

##### `ConfirmFullCapture`<sup>Optional</sup> <a name="ConfirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture"></a>

```csharp
public bool|IResolvable ConfirmFullCapture { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one.

The API rejects such a change without it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#confirm_full_capture | AiGatewayDataCaptureOverride#confirm_full_capture}

---

##### `MetadataCapture`<sup>Optional</sup> <a name="MetadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture"></a>

```csharp
public string[] MetadataCapture { get; set; }
```

- *Type:* string[]

Items that Metadata-only capture adds to matching spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, use an empty set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#metadata_capture | AiGatewayDataCaptureOverride#metadata_capture}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Request tags the override matches, such as `provider`, `model`, or `ml_app`.

A request matches when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#tags | AiGatewayDataCaptureOverride#tags}

---

##### `TeamId`<sup>Optional</sup> <a name="TeamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId"></a>

```csharp
public string TeamId { get; set; }
```

- *Type:* string

UUID of a Datadog Team.

When set, the override matches requests that select this team with the `x-ai-gateway-team` header. At least one of `team_id`, `user_id`, and `tags` is required.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#team_id | AiGatewayDataCaptureOverride#team_id}

---

##### `UserId`<sup>Optional</sup> <a name="UserId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId"></a>

```csharp
public string UserId { get; set; }
```

- *Type:* string

UUID of a Datadog user. When set, the override matches requests from this user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#user_id | AiGatewayDataCaptureOverride#user_id}

---



