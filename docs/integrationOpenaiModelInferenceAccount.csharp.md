# `integrationOpenaiModelInferenceAccount` Submodule <a name="`integrationOpenaiModelInferenceAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiModelInferenceAccount <a name="IntegrationOpenaiModelInferenceAccount" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account datadog_integration_openai_model_inference_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccount(Construct Scope, string Id, IntegrationOpenaiModelInferenceAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig">IntegrationOpenaiModelInferenceAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig">IntegrationOpenaiModelInferenceAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationOpenaiModelInferenceAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows"></a>

```csharp
private void PutDataflows(IntegrationOpenaiModelInferenceAccountDataflows Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings"></a>

```csharp
private void PutSettings(IntegrationOpenaiModelInferenceAccountSettings Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetDataflows"></a>

```csharp
private void ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiModelInferenceAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiModelInferenceAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiModelInferenceAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiModelInferenceAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationOpenaiModelInferenceAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationOpenaiModelInferenceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#import import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiModelInferenceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference">IntegrationOpenaiModelInferenceAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settingsInput">SettingsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authentication"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflows"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settings"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountSettingsOutputReference Settings { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference">IntegrationOpenaiModelInferenceAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflowsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflows DataflowsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settingsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountSettings SettingsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiModelInferenceAccountAuthentication <a name="IntegrationOpenaiModelInferenceAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountAuthentication {
    IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth OpenAiModelInferenceIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.property.openAiModelInferenceIntegrationAccountBearerTokenAuth">OpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `OpenAiModelInferenceIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="OpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.property.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth OpenAiModelInferenceIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#open_ai_model_inference_integration_account_bearer_token_auth IntegrationOpenaiModelInferenceAccount#open_ai_model_inference_integration_account_bearer_token_auth}

---

### IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#auth_type IntegrationOpenaiModelInferenceAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token IntegrationOpenaiModelInferenceAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo IntegrationOpenaiModelInferenceAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo_version IntegrationOpenaiModelInferenceAccount#token_wo_version}

---

### IntegrationOpenaiModelInferenceAccountConfig <a name="IntegrationOpenaiModelInferenceAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationOpenaiModelInferenceAccountAuthentication Authentication,
    string Name,
    IntegrationOpenaiModelInferenceAccountSettings Settings,
    IntegrationOpenaiModelInferenceAccountDataflows Dataflows = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | Authentication configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | Settings configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.authentication"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

Authentication configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#authentication IntegrationOpenaiModelInferenceAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#name IntegrationOpenaiModelInferenceAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.settings"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountSettings Settings { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

Settings configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#settings IntegrationOpenaiModelInferenceAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dataflows"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflows Dataflows { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#dataflows IntegrationOpenaiModelInferenceAccount#dataflows}

---

### IntegrationOpenaiModelInferenceAccountDataflows <a name="IntegrationOpenaiModelInferenceAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflows {
    IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions OpenaiLlmCompletions = null,
    IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData OpenaiProjectCloudCostData = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiLlmCompletions">OpenaiLlmCompletions</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/). |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiProjectCloudCostData">OpenaiProjectCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). |

---

##### `OpenaiLlmCompletions`<sup>Optional</sup> <a name="OpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiLlmCompletions"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions OpenaiLlmCompletions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_llm_completions IntegrationOpenaiModelInferenceAccount#openai_llm_completions}

---

##### `OpenaiProjectCloudCostData`<sup>Optional</sup> <a name="OpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiProjectCloudCostData"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData OpenaiProjectCloudCostData { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_project_cloud_cost_data IntegrationOpenaiModelInferenceAccount#openai_project_cloud_cost_data}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus {

};
```


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus {

};
```


### IntegrationOpenaiModelInferenceAccountSettings <a name="IntegrationOpenaiModelInferenceAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountSettings {
    string CustomTags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.property.customTags">CustomTags</a></code> | <code>string</code> | Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`. |

---

##### `CustomTags`<sup>Optional</sup> <a name="CustomTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.property.customTags"></a>

```csharp
public string CustomTags { get; set; }
```

- *Type:* string

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#custom_tags IntegrationOpenaiModelInferenceAccount#custom_tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth">PutOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth">ResetOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenAiModelInferenceIntegrationAccountBearerTokenAuth` <a name="PutOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutOpenAiModelInferenceIntegrationAccountBearerTokenAuth(IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---

##### `ResetOpenAiModelInferenceIntegrationAccountBearerTokenAuth` <a name="ResetOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetOpenAiModelInferenceIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuth">OpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuthInput">OpenAiModelInferenceIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenAiModelInferenceIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="OpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference OpenAiModelInferenceIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `OpenAiModelInferenceIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="OpenAiModelInferenceIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth OpenAiModelInferenceIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions">PutOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData">PutOpenaiProjectCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiLlmCompletions">ResetOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiProjectCloudCostData">ResetOpenaiProjectCloudCostData</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenaiLlmCompletions` <a name="PutOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions"></a>

```csharp
private void PutOpenaiLlmCompletions(IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---

##### `PutOpenaiProjectCloudCostData` <a name="PutOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData"></a>

```csharp
private void PutOpenaiProjectCloudCostData(IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---

##### `ResetOpenaiLlmCompletions` <a name="ResetOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiLlmCompletions"></a>

```csharp
private void ResetOpenaiLlmCompletions()
```

##### `ResetOpenaiProjectCloudCostData` <a name="ResetOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiProjectCloudCostData"></a>

```csharp
private void ResetOpenaiProjectCloudCostData()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletions">OpenaiLlmCompletions</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostData">OpenaiProjectCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletionsInput">OpenaiLlmCompletionsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostDataInput">OpenaiProjectCloudCostDataInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenaiLlmCompletions`<sup>Required</sup> <a name="OpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletions"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference OpenaiLlmCompletions { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference</a>

---

##### `OpenaiProjectCloudCostData`<sup>Required</sup> <a name="OpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostData"></a>

```csharp
public IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference OpenaiProjectCloudCostData { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference</a>

---

##### `OpenaiLlmCompletionsInput`<sup>Optional</sup> <a name="OpenaiLlmCompletionsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletionsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions OpenaiLlmCompletionsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---

##### `OpenaiProjectCloudCostDataInput`<sup>Optional</sup> <a name="OpenaiProjectCloudCostDataInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostDataInput"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData OpenaiProjectCloudCostDataInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountDataflows InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---


### IntegrationOpenaiModelInferenceAccountSettingsOutputReference <a name="IntegrationOpenaiModelInferenceAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiModelInferenceAccountSettingsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resetCustomTags">ResetCustomTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCustomTags` <a name="ResetCustomTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resetCustomTags"></a>

```csharp
private void ResetCustomTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTagsInput">CustomTagsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTags">CustomTags</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CustomTagsInput`<sup>Optional</sup> <a name="CustomTagsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTagsInput"></a>

```csharp
public string CustomTagsInput { get; }
```

- *Type:* string

---

##### `CustomTags`<sup>Required</sup> <a name="CustomTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTags"></a>

```csharp
public string CustomTags { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiModelInferenceAccountSettings InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---



