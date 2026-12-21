# `integrationCoreweaveCloudAccount` Submodule <a name="`integrationCoreweaveCloudAccount` Submodule" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationCoreweaveCloudAccount <a name="IntegrationCoreweaveCloudAccount" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account datadog_integration_coreweave_cloud_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccount(Construct Scope, string Id, IntegrationCoreweaveCloudAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig">IntegrationCoreweaveCloudAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig">IntegrationCoreweaveCloudAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationCoreweaveCloudAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows"></a>

```csharp
private void PutDataflows(IntegrationCoreweaveCloudAccountDataflows Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings"></a>

```csharp
private void PutSettings(IntegrationCoreweaveCloudAccountSettings Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.resetDataflows"></a>

```csharp
private void ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationCoreweaveCloudAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationCoreweaveCloudAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationCoreweaveCloudAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationCoreweaveCloudAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationCoreweaveCloudAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationCoreweaveCloudAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationCoreweaveCloudAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#import import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationCoreweaveCloudAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference">IntegrationCoreweaveCloudAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference">IntegrationCoreweaveCloudAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference">IntegrationCoreweaveCloudAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settingsInput">SettingsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authentication"></a>

```csharp
public IntegrationCoreweaveCloudAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference">IntegrationCoreweaveCloudAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflows"></a>

```csharp
public IntegrationCoreweaveCloudAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference">IntegrationCoreweaveCloudAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settings"></a>

```csharp
public IntegrationCoreweaveCloudAccountSettingsOutputReference Settings { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference">IntegrationCoreweaveCloudAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.dataflowsInput"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountDataflows DataflowsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.settingsInput"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountSettings SettingsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationCoreweaveCloudAccountAuthentication <a name="IntegrationCoreweaveCloudAccountAuthentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountAuthentication {
    IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth CoreWeaveCloudIntegrationAccountApiTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.property.coreWeaveCloudIntegrationAccountApiTokenAuth">CoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | The API token authentication method configured on the account. |

---

##### `CoreWeaveCloudIntegrationAccountApiTokenAuth`<sup>Optional</sup> <a name="CoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication.property.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```csharp
public IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth CoreWeaveCloudIntegrationAccountApiTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

The API token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#core_weave_cloud_integration_account_api_token_auth IntegrationCoreweaveCloudAccount#core_weave_cloud_integration_account_api_token_auth}

---

### IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth <a name="IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth {
    string ApiToken = null,
    string ApiTokenWo = null,
    string ApiTokenWoVersion = null,
    string AuthType = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiToken">ApiToken</a></code> | <code>string</code> | Secret CoreWeave API access token used to authenticate with CoreWeave. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWo">ApiTokenWo</a></code> | <code>string</code> | Secret CoreWeave API access token used to authenticate with CoreWeave. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWoVersion">ApiTokenWoVersion</a></code> | <code>string</code> | Version trigger for api_token_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`. |

---

##### `ApiToken`<sup>Optional</sup> <a name="ApiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiToken"></a>

```csharp
public string ApiToken { get; set; }
```

- *Type:* string

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. Exactly one of `api_token` or `api_token_wo` must be set. Prefer `api_token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token IntegrationCoreweaveCloudAccount#api_token}

---

##### `ApiTokenWo`<sup>Optional</sup> <a name="ApiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWo"></a>

```csharp
public string ApiTokenWo { get; set; }
```

- *Type:* string

Secret CoreWeave API access token used to authenticate with CoreWeave.

Values that do not start with `CW-SECRET-` are rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo IntegrationCoreweaveCloudAccount#api_token_wo}

---

##### `ApiTokenWoVersion`<sup>Optional</sup> <a name="ApiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.apiTokenWoVersion"></a>

```csharp
public string ApiTokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for api_token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#api_token_wo_version IntegrationCoreweaveCloudAccount#api_token_wo_version}

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `coreweave_api_token`. Defaults to `"coreweave_api_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#auth_type IntegrationCoreweaveCloudAccount#auth_type}

---

### IntegrationCoreweaveCloudAccountConfig <a name="IntegrationCoreweaveCloudAccountConfig" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationCoreweaveCloudAccountAuthentication Authentication,
    string Name,
    IntegrationCoreweaveCloudAccountSettings Settings,
    IntegrationCoreweaveCloudAccountDataflows Dataflows = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | Authentication configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | Settings configured on the CoreWeave integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | Data Datadog collects from CoreWeave, keyed by dataflow id. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.authentication"></a>

```csharp
public IntegrationCoreweaveCloudAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

Authentication configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#authentication IntegrationCoreweaveCloudAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#name IntegrationCoreweaveCloudAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.settings"></a>

```csharp
public IntegrationCoreweaveCloudAccountSettings Settings { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

Settings configured on the CoreWeave integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#settings IntegrationCoreweaveCloudAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountConfig.property.dataflows"></a>

```csharp
public IntegrationCoreweaveCloudAccountDataflows Dataflows { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

Data Datadog collects from CoreWeave, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#dataflows IntegrationCoreweaveCloudAccount#dataflows}

---

### IntegrationCoreweaveCloudAccountDataflows <a name="IntegrationCoreweaveCloudAccountDataflows" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountDataflows {
    IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs CoreweaveCloudLogs = null,
    IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics CoreweaveCloudMetrics = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudLogs">CoreweaveCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudMetrics">CoreweaveCloudMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those. |

---

##### `CoreweaveCloudLogs`<sup>Optional</sup> <a name="CoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudLogs"></a>

```csharp
public IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs CoreweaveCloudLogs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

Service logs for CoreWeave-managed components in each CoreWeave region: the CKS control plane (such as `kube-apiserver` and `etcd`), CoreWeave add-on services in the `cw-*` and `kube-system` namespaces, SUNK, and node system logs such as `kubelet` and `containerd`.

Logs from your own workloads and Kubernetes audit logs are not collected. Logs are sent with `source:coreweave`, with CoreWeave log labels such as `namespace`, `app`, and `systemd_unit` added as tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_logs IntegrationCoreweaveCloudAccount#coreweave_cloud_logs}

---

##### `CoreweaveCloudMetrics`<sup>Optional</sup> <a name="CoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows.property.coreweaveCloudMetrics"></a>

```csharp
public IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics CoreweaveCloudMetrics { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

Metrics from your CoreWeave organization: CoreWeave service metrics collected through its PromQL-compatible Prometheus endpoint, plus the `coreweave.*` namespaces from CoreWeave products such as Kubernetes, Database, Distributed File Storage, Inference, and Object Storage. Compute metrics (`coreweave.bare_metal`, `coreweave.gpu`, `coreweave.nccl`, and `coreweave.node`) are in Preview. Container metrics are not collected; install the Datadog Agent on your clusters for those.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#coreweave_cloud_metrics IntegrationCoreweaveCloudAccount#coreweave_cloud_metrics}

---

### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case the documented default applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#enabled IntegrationCoreweaveCloudAccount#enabled}

---

### IntegrationCoreweaveCloudAccountSettings <a name="IntegrationCoreweaveCloudAccountSettings" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountSettings {
    string[] AccountTags = null,
    string[] ClusterFilters = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.accountTags">AccountTags</a></code> | <code>string[]</code> | Tags added to all data collected from this CoreWeave account. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.clusterFilters">ClusterFilters</a></code> | <code>string[]</code> | Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured. |

---

##### `AccountTags`<sup>Optional</sup> <a name="AccountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.accountTags"></a>

```csharp
public string[] AccountTags { get; set; }
```

- *Type:* string[]

Tags added to all data collected from this CoreWeave account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#account_tags IntegrationCoreweaveCloudAccount#account_tags}

---

##### `ClusterFilters`<sup>Optional</sup> <a name="ClusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings.property.clusterFilters"></a>

```csharp
public string[] ClusterFilters { get; set; }
```

- *Type:* string[]

Tag-filter rules limiting metric collection to matching clusters. Absent when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_coreweave_cloud_account#cluster_filters IntegrationCoreweaveCloudAccount#cluster_filters}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference <a name="IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiToken">ResetApiToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWo">ResetApiTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWoVersion">ResetApiTokenWoVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetApiToken` <a name="ResetApiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiToken"></a>

```csharp
private void ResetApiToken()
```

##### `ResetApiTokenWo` <a name="ResetApiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWo"></a>

```csharp
private void ResetApiTokenWo()
```

##### `ResetApiTokenWoVersion` <a name="ResetApiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetApiTokenWoVersion"></a>

```csharp
private void ResetApiTokenWoVersion()
```

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenInput">ApiTokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoInput">ApiTokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersionInput">ApiTokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiToken">ApiToken</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWo">ApiTokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersion">ApiTokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ApiTokenInput`<sup>Optional</sup> <a name="ApiTokenInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenInput"></a>

```csharp
public string ApiTokenInput { get; }
```

- *Type:* string

---

##### `ApiTokenWoInput`<sup>Optional</sup> <a name="ApiTokenWoInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoInput"></a>

```csharp
public string ApiTokenWoInput { get; }
```

- *Type:* string

---

##### `ApiTokenWoVersionInput`<sup>Optional</sup> <a name="ApiTokenWoVersionInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersionInput"></a>

```csharp
public string ApiTokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `ApiToken`<sup>Required</sup> <a name="ApiToken" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiToken"></a>

```csharp
public string ApiToken { get; }
```

- *Type:* string

---

##### ~~`ApiTokenWo`~~<sup>Required</sup> <a name="ApiTokenWo" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string ApiTokenWo { get; }
```

- *Type:* string

---

##### `ApiTokenWoVersion`<sup>Required</sup> <a name="ApiTokenWoVersion" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.apiTokenWoVersion"></a>

```csharp
public string ApiTokenWoVersion { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---


### IntegrationCoreweaveCloudAccountAuthenticationOutputReference <a name="IntegrationCoreweaveCloudAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth">PutCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resetCoreWeaveCloudIntegrationAccountApiTokenAuth">ResetCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCoreWeaveCloudIntegrationAccountApiTokenAuth` <a name="PutCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```csharp
private void PutCoreWeaveCloudIntegrationAccountApiTokenAuth(IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.putCoreWeaveCloudIntegrationAccountApiTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---

##### `ResetCoreWeaveCloudIntegrationAccountApiTokenAuth` <a name="ResetCoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.resetCoreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```csharp
private void ResetCoreWeaveCloudIntegrationAccountApiTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuth">CoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuthInput">CoreWeaveCloudIntegrationAccountApiTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CoreWeaveCloudIntegrationAccountApiTokenAuth`<sup>Required</sup> <a name="CoreWeaveCloudIntegrationAccountApiTokenAuth" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuth"></a>

```csharp
public IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference CoreWeaveCloudIntegrationAccountApiTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuthOutputReference</a>

---

##### `CoreWeaveCloudIntegrationAccountApiTokenAuthInput`<sup>Optional</sup> <a name="CoreWeaveCloudIntegrationAccountApiTokenAuthInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.coreWeaveCloudIntegrationAccountApiTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth CoreWeaveCloudIntegrationAccountApiTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth">IntegrationCoreweaveCloudAccountAuthenticationCoreWeaveCloudIntegrationAccountApiTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountAuthentication">IntegrationCoreweaveCloudAccountAuthentication</a>

---


### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---


### IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---


### IntegrationCoreweaveCloudAccountDataflowsOutputReference <a name="IntegrationCoreweaveCloudAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs">PutCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics">PutCoreweaveCloudMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudLogs">ResetCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudMetrics">ResetCoreweaveCloudMetrics</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCoreweaveCloudLogs` <a name="PutCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs"></a>

```csharp
private void PutCoreweaveCloudLogs(IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---

##### `PutCoreweaveCloudMetrics` <a name="PutCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics"></a>

```csharp
private void PutCoreweaveCloudMetrics(IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.putCoreweaveCloudMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---

##### `ResetCoreweaveCloudLogs` <a name="ResetCoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudLogs"></a>

```csharp
private void ResetCoreweaveCloudLogs()
```

##### `ResetCoreweaveCloudMetrics` <a name="ResetCoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.resetCoreweaveCloudMetrics"></a>

```csharp
private void ResetCoreweaveCloudMetrics()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogs">CoreweaveCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetrics">CoreweaveCloudMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogsInput">CoreweaveCloudLogsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetricsInput">CoreweaveCloudMetricsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CoreweaveCloudLogs`<sup>Required</sup> <a name="CoreweaveCloudLogs" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogs"></a>

```csharp
public IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference CoreweaveCloudLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogsOutputReference</a>

---

##### `CoreweaveCloudMetrics`<sup>Required</sup> <a name="CoreweaveCloudMetrics" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetrics"></a>

```csharp
public IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference CoreweaveCloudMetrics { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetricsOutputReference</a>

---

##### `CoreweaveCloudLogsInput`<sup>Optional</sup> <a name="CoreweaveCloudLogsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudLogsInput"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs CoreweaveCloudLogsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudLogs</a>

---

##### `CoreweaveCloudMetricsInput`<sup>Optional</sup> <a name="CoreweaveCloudMetricsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.coreweaveCloudMetricsInput"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics CoreweaveCloudMetricsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics">IntegrationCoreweaveCloudAccountDataflowsCoreweaveCloudMetrics</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountDataflows InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountDataflows">IntegrationCoreweaveCloudAccountDataflows</a>

---


### IntegrationCoreweaveCloudAccountSettingsOutputReference <a name="IntegrationCoreweaveCloudAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationCoreweaveCloudAccountSettingsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetAccountTags">ResetAccountTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetClusterFilters">ResetClusterFilters</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAccountTags` <a name="ResetAccountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetAccountTags"></a>

```csharp
private void ResetAccountTags()
```

##### `ResetClusterFilters` <a name="ResetClusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.resetClusterFilters"></a>

```csharp
private void ResetClusterFilters()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTagsInput">AccountTagsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFiltersInput">ClusterFiltersInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTags">AccountTags</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFilters">ClusterFilters</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AccountTagsInput`<sup>Optional</sup> <a name="AccountTagsInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTagsInput"></a>

```csharp
public string[] AccountTagsInput { get; }
```

- *Type:* string[]

---

##### `ClusterFiltersInput`<sup>Optional</sup> <a name="ClusterFiltersInput" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFiltersInput"></a>

```csharp
public string[] ClusterFiltersInput { get; }
```

- *Type:* string[]

---

##### `AccountTags`<sup>Required</sup> <a name="AccountTags" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.accountTags"></a>

```csharp
public string[] AccountTags { get; }
```

- *Type:* string[]

---

##### `ClusterFilters`<sup>Required</sup> <a name="ClusterFilters" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.clusterFilters"></a>

```csharp
public string[] ClusterFilters { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettingsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationCoreweaveCloudAccountSettings InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationCoreweaveCloudAccount.IntegrationCoreweaveCloudAccountSettings">IntegrationCoreweaveCloudAccountSettings</a>

---



