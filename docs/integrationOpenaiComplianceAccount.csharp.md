# `integrationOpenaiComplianceAccount` Submodule <a name="`integrationOpenaiComplianceAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiComplianceAccount <a name="IntegrationOpenaiComplianceAccount" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account | datadog_integration_openai_compliance_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccount(Construct Scope, string Id, IntegrationOpenaiComplianceAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig">IntegrationOpenaiComplianceAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig">IntegrationOpenaiComplianceAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationOpenaiComplianceAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows"></a>

```csharp
private void PutDataflows(IntegrationOpenaiComplianceAccountDataflows Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings"></a>

```csharp
private void PutSettings(IntegrationOpenaiComplianceAccountSettings Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.resetDataflows"></a>

```csharp
private void ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiComplianceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiComplianceAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiComplianceAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiComplianceAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiComplianceAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationOpenaiComplianceAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationOpenaiComplianceAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationOpenaiComplianceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiComplianceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference">IntegrationOpenaiComplianceAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settingsInput">SettingsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authentication"></a>

```csharp
public IntegrationOpenaiComplianceAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflows"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settings"></a>

```csharp
public IntegrationOpenaiComplianceAccountSettingsOutputReference Settings { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference">IntegrationOpenaiComplianceAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.dataflowsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflows DataflowsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.settingsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountSettings SettingsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiComplianceAccountAuthentication <a name="IntegrationOpenaiComplianceAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountAuthentication {
    IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth OpenAiComplianceIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.property.openAiComplianceIntegrationAccountBearerTokenAuth">OpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `OpenAiComplianceIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="OpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication.property.openAiComplianceIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth OpenAiComplianceIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#open_ai_compliance_integration_account_bearer_token_auth | IntegrationOpenaiComplianceAccount#open_ai_compliance_integration_account_bearer_token_auth}

---

### IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. This write-only value is not stored in Terraform state. Requires Terraform 1.11+. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#auth_type | IntegrationOpenaiComplianceAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token | IntegrationOpenaiComplianceAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

Admin key for the ChatGPT workspace, created in the [OpenAI Admin Console](https://admin.openai.com) under **Credentials > Admin keys**. Grant the read permission for each log type you enable. When the key expires, collection stops until you update `token`. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo | IntegrationOpenaiComplianceAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#token_wo_version | IntegrationOpenaiComplianceAccount#token_wo_version}

---

### IntegrationOpenaiComplianceAccountConfig <a name="IntegrationOpenaiComplianceAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationOpenaiComplianceAccountAuthentication Authentication,
    string Name,
    IntegrationOpenaiComplianceAccountSettings Settings,
    IntegrationOpenaiComplianceAccountDataflows Dataflows = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | Authentication configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | Settings configured on the OpenAI Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | Data Datadog collects from OpenAI Compliance, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.authentication"></a>

```csharp
public IntegrationOpenaiComplianceAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

Authentication configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#authentication | IntegrationOpenaiComplianceAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#name | IntegrationOpenaiComplianceAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.settings"></a>

```csharp
public IntegrationOpenaiComplianceAccountSettings Settings { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

Settings configured on the OpenAI Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#settings | IntegrationOpenaiComplianceAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountConfig.property.dataflows"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflows Dataflows { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

Data Datadog collects from OpenAI Compliance, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#dataflows | IntegrationOpenaiComplianceAccount#dataflows}

---

### IntegrationOpenaiComplianceAccountDataflows <a name="IntegrationOpenaiComplianceAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflows {
    IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole OpenaiComplianceAgentConsole = null,
    IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs OpenaiComplianceAppAuthLogs = null,
    IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs OpenaiComplianceAppLogs = null,
    IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs OpenaiComplianceAuditLogs = null,
    IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs OpenaiComplianceAuthLogs = null,
    IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs OpenaiComplianceCodexLogs = null,
    IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs OpenaiComplianceCodexSecurityLogs = null,
    IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages OpenaiComplianceConversationMessages = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAgentConsole">OpenaiComplianceAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a></code> | ChatGPT conversation messages, shown in Agent Console. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppAuthLogs">OpenaiComplianceAppAuthLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a></code> | Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppLogs">OpenaiComplianceAppLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuditLogs">OpenaiComplianceAuditLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a></code> | Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuthLogs">OpenaiComplianceAuthLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a></code> | User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexLogs">OpenaiComplianceCodexLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a></code> | Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexSecurityLogs">OpenaiComplianceCodexSecurityLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a></code> | Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceConversationMessages">OpenaiComplianceConversationMessages</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a></code> | User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data. |

---

##### `OpenaiComplianceAgentConsole`<sup>Optional</sup> <a name="OpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAgentConsole"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole OpenaiComplianceAgentConsole { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

ChatGPT conversation messages, shown in Agent Console.

Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_agent_console | IntegrationOpenaiComplianceAccount#openai_compliance_agent_console}

---

##### `OpenaiComplianceAppAuthLogs`<sup>Optional</sup> <a name="OpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppAuthLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs OpenaiComplianceAppAuthLogs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

Connector linking and unlinking activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_auth_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_auth_logs | IntegrationOpenaiComplianceAccount#openai_compliance_app_auth_logs}

---

##### `OpenaiComplianceAppLogs`<sup>Optional</sup> <a name="OpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAppLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs OpenaiComplianceAppLogs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

Requests and responses for apps used in ChatGPT, such as MCP connectors, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.app_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_app_logs | IntegrationOpenaiComplianceAccount#openai_compliance_app_logs}

---

##### `OpenaiComplianceAuditLogs`<sup>Optional</sup> <a name="OpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuditLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs OpenaiComplianceAuditLogs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

Workspace administration and configuration activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.audit_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_audit_logs | IntegrationOpenaiComplianceAccount#openai_compliance_audit_logs}

---

##### `OpenaiComplianceAuthLogs`<sup>Optional</sup> <a name="OpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceAuthLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs OpenaiComplianceAuthLogs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

User sign-in and authentication activity, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.auth_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_auth_logs | IntegrationOpenaiComplianceAccount#openai_compliance_auth_logs}

---

##### `OpenaiComplianceCodexLogs`<sup>Optional</sup> <a name="OpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs OpenaiComplianceCodexLogs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

Codex activity, including prompts, model responses, and tool and MCP calls, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Logs appear only when the corresponding activity occurs in the workspace. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_logs | IntegrationOpenaiComplianceAccount#openai_compliance_codex_logs}

---

##### `OpenaiComplianceCodexSecurityLogs`<sup>Optional</sup> <a name="OpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceCodexSecurityLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs OpenaiComplianceCodexSecurityLogs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

Findings from Codex code scanning, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Produces data only for workspaces that run Codex code scanning. Requires the `chatgpt.enterprise.compliance_logs_platform.codex_security_log.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_codex_security_logs | IntegrationOpenaiComplianceAccount#openai_compliance_codex_security_logs}

---

##### `OpenaiComplianceConversationMessages`<sup>Optional</sup> <a name="OpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows.property.openaiComplianceConversationMessages"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages OpenaiComplianceConversationMessages { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

User and assistant messages in ChatGPT conversations, including message content, collected into [Log Management](https://docs.datadoghq.com/logs/) with the source `openai-compliance`. Requires the `chatgpt.enterprise.compliance_logs_platform.conversation_message.read` scope on the API key. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_conversation_messages | IntegrationOpenaiComplianceAccount#openai_compliance_conversation_messages}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsoleStatus {

};
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogsStatus {

};
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus {

};
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogsStatus {

};
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogsStatus {

};
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogsStatus {

};
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogsStatus {

};
```


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#enabled | IntegrationOpenaiComplianceAccount#enabled}

---

### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessagesStatus {

};
```


### IntegrationOpenaiComplianceAccountSettings <a name="IntegrationOpenaiComplianceAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountSettings {
    string OpenaiComplianceWorkspaceId
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.property.openaiComplianceWorkspaceId">OpenaiComplianceWorkspaceId</a></code> | <code>string</code> | ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings. |

---

##### `OpenaiComplianceWorkspaceId`<sup>Required</sup> <a name="OpenaiComplianceWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings.property.openaiComplianceWorkspaceId"></a>

```csharp
public string OpenaiComplianceWorkspaceId { get; set; }
```

- *Type:* string

ID of the ChatGPT workspace (a UUID), shown under **Workspace details** in the ChatGPT workspace settings.

Use the workspace ID, not the organization ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_compliance_account#openai_compliance_workspace_id | IntegrationOpenaiComplianceAccount#openai_compliance_workspace_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiComplianceAccountAuthenticationOutputReference <a name="IntegrationOpenaiComplianceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth">PutOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resetOpenAiComplianceIntegrationAccountBearerTokenAuth">ResetOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenAiComplianceIntegrationAccountBearerTokenAuth` <a name="PutOpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutOpenAiComplianceIntegrationAccountBearerTokenAuth(IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.putOpenAiComplianceIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `ResetOpenAiComplianceIntegrationAccountBearerTokenAuth` <a name="ResetOpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.resetOpenAiComplianceIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetOpenAiComplianceIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuth">OpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuthInput">OpenAiComplianceIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenAiComplianceIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="OpenAiComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference OpenAiComplianceIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `OpenAiComplianceIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="OpenAiComplianceIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.openAiComplianceIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth OpenAiComplianceIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth">IntegrationOpenaiComplianceAccountAuthenticationOpenAiComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountAuthentication">IntegrationOpenaiComplianceAccountAuthentication</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsStatus</a>

---


### IntegrationOpenaiComplianceAccountDataflowsOutputReference <a name="IntegrationOpenaiComplianceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole">PutOpenaiComplianceAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs">PutOpenaiComplianceAppAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs">PutOpenaiComplianceAppLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs">PutOpenaiComplianceAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs">PutOpenaiComplianceAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs">PutOpenaiComplianceCodexLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs">PutOpenaiComplianceCodexSecurityLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages">PutOpenaiComplianceConversationMessages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAgentConsole">ResetOpenaiComplianceAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppAuthLogs">ResetOpenaiComplianceAppAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppLogs">ResetOpenaiComplianceAppLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuditLogs">ResetOpenaiComplianceAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuthLogs">ResetOpenaiComplianceAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexLogs">ResetOpenaiComplianceCodexLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexSecurityLogs">ResetOpenaiComplianceCodexSecurityLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceConversationMessages">ResetOpenaiComplianceConversationMessages</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenaiComplianceAgentConsole` <a name="PutOpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole"></a>

```csharp
private void PutOpenaiComplianceAgentConsole(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAgentConsole.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

---

##### `PutOpenaiComplianceAppAuthLogs` <a name="PutOpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs"></a>

```csharp
private void PutOpenaiComplianceAppAuthLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppAuthLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

---

##### `PutOpenaiComplianceAppLogs` <a name="PutOpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs"></a>

```csharp
private void PutOpenaiComplianceAppLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAppLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

---

##### `PutOpenaiComplianceAuditLogs` <a name="PutOpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs"></a>

```csharp
private void PutOpenaiComplianceAuditLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuditLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

---

##### `PutOpenaiComplianceAuthLogs` <a name="PutOpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs"></a>

```csharp
private void PutOpenaiComplianceAuthLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceAuthLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

---

##### `PutOpenaiComplianceCodexLogs` <a name="PutOpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs"></a>

```csharp
private void PutOpenaiComplianceCodexLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

---

##### `PutOpenaiComplianceCodexSecurityLogs` <a name="PutOpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs"></a>

```csharp
private void PutOpenaiComplianceCodexSecurityLogs(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceCodexSecurityLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

---

##### `PutOpenaiComplianceConversationMessages` <a name="PutOpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages"></a>

```csharp
private void PutOpenaiComplianceConversationMessages(IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.putOpenaiComplianceConversationMessages.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

---

##### `ResetOpenaiComplianceAgentConsole` <a name="ResetOpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAgentConsole"></a>

```csharp
private void ResetOpenaiComplianceAgentConsole()
```

##### `ResetOpenaiComplianceAppAuthLogs` <a name="ResetOpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppAuthLogs"></a>

```csharp
private void ResetOpenaiComplianceAppAuthLogs()
```

##### `ResetOpenaiComplianceAppLogs` <a name="ResetOpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAppLogs"></a>

```csharp
private void ResetOpenaiComplianceAppLogs()
```

##### `ResetOpenaiComplianceAuditLogs` <a name="ResetOpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuditLogs"></a>

```csharp
private void ResetOpenaiComplianceAuditLogs()
```

##### `ResetOpenaiComplianceAuthLogs` <a name="ResetOpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceAuthLogs"></a>

```csharp
private void ResetOpenaiComplianceAuthLogs()
```

##### `ResetOpenaiComplianceCodexLogs` <a name="ResetOpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexLogs"></a>

```csharp
private void ResetOpenaiComplianceCodexLogs()
```

##### `ResetOpenaiComplianceCodexSecurityLogs` <a name="ResetOpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceCodexSecurityLogs"></a>

```csharp
private void ResetOpenaiComplianceCodexSecurityLogs()
```

##### `ResetOpenaiComplianceConversationMessages` <a name="ResetOpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.resetOpenaiComplianceConversationMessages"></a>

```csharp
private void ResetOpenaiComplianceConversationMessages()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsole">OpenaiComplianceAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogs">OpenaiComplianceAppAuthLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogs">OpenaiComplianceAppLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogs">OpenaiComplianceAuditLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogs">OpenaiComplianceAuthLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogs">OpenaiComplianceCodexLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogs">OpenaiComplianceCodexSecurityLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessages">OpenaiComplianceConversationMessages</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsoleInput">OpenaiComplianceAgentConsoleInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogsInput">OpenaiComplianceAppAuthLogsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogsInput">OpenaiComplianceAppLogsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogsInput">OpenaiComplianceAuditLogsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogsInput">OpenaiComplianceAuthLogsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogsInput">OpenaiComplianceCodexLogsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogsInput">OpenaiComplianceCodexSecurityLogsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessagesInput">OpenaiComplianceConversationMessagesInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenaiComplianceAgentConsole`<sup>Required</sup> <a name="OpenaiComplianceAgentConsole" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsole"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference OpenaiComplianceAgentConsole { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `OpenaiComplianceAppAuthLogs`<sup>Required</sup> <a name="OpenaiComplianceAppAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference OpenaiComplianceAppAuthLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `OpenaiComplianceAppLogs`<sup>Required</sup> <a name="OpenaiComplianceAppLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference OpenaiComplianceAppLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `OpenaiComplianceAuditLogs`<sup>Required</sup> <a name="OpenaiComplianceAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference OpenaiComplianceAuditLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `OpenaiComplianceAuthLogs`<sup>Required</sup> <a name="OpenaiComplianceAuthLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference OpenaiComplianceAuthLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `OpenaiComplianceCodexLogs`<sup>Required</sup> <a name="OpenaiComplianceCodexLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference OpenaiComplianceCodexLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `OpenaiComplianceCodexSecurityLogs`<sup>Required</sup> <a name="OpenaiComplianceCodexSecurityLogs" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogs"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference OpenaiComplianceCodexSecurityLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `OpenaiComplianceConversationMessages`<sup>Required</sup> <a name="OpenaiComplianceConversationMessages" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessages"></a>

```csharp
public IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference OpenaiComplianceConversationMessages { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogsOutputReference</a>

---

##### `OpenaiComplianceAgentConsoleInput`<sup>Optional</sup> <a name="OpenaiComplianceAgentConsoleInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAgentConsoleInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole OpenaiComplianceAgentConsoleInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAgentConsole</a>

---

##### `OpenaiComplianceAppAuthLogsInput`<sup>Optional</sup> <a name="OpenaiComplianceAppAuthLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppAuthLogsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs OpenaiComplianceAppAuthLogsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppAuthLogs</a>

---

##### `OpenaiComplianceAppLogsInput`<sup>Optional</sup> <a name="OpenaiComplianceAppLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAppLogsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs OpenaiComplianceAppLogsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAppLogs</a>

---

##### `OpenaiComplianceAuditLogsInput`<sup>Optional</sup> <a name="OpenaiComplianceAuditLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuditLogsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs OpenaiComplianceAuditLogsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuditLogs</a>

---

##### `OpenaiComplianceAuthLogsInput`<sup>Optional</sup> <a name="OpenaiComplianceAuthLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceAuthLogsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs OpenaiComplianceAuthLogsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceAuthLogs</a>

---

##### `OpenaiComplianceCodexLogsInput`<sup>Optional</sup> <a name="OpenaiComplianceCodexLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexLogsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs OpenaiComplianceCodexLogsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexLogs</a>

---

##### `OpenaiComplianceCodexSecurityLogsInput`<sup>Optional</sup> <a name="OpenaiComplianceCodexSecurityLogsInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceCodexSecurityLogsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs OpenaiComplianceCodexSecurityLogsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceCodexSecurityLogs</a>

---

##### `OpenaiComplianceConversationMessagesInput`<sup>Optional</sup> <a name="OpenaiComplianceConversationMessagesInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.openaiComplianceConversationMessagesInput"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages OpenaiComplianceConversationMessagesInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages">IntegrationOpenaiComplianceAccountDataflowsOpenaiComplianceConversationMessages</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountDataflows InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountDataflows">IntegrationOpenaiComplianceAccountDataflows</a>

---


### IntegrationOpenaiComplianceAccountSettingsOutputReference <a name="IntegrationOpenaiComplianceAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiComplianceAccountSettingsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceIdInput">OpenaiComplianceWorkspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceId">OpenaiComplianceWorkspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenaiComplianceWorkspaceIdInput`<sup>Optional</sup> <a name="OpenaiComplianceWorkspaceIdInput" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceIdInput"></a>

```csharp
public string OpenaiComplianceWorkspaceIdInput { get; }
```

- *Type:* string

---

##### `OpenaiComplianceWorkspaceId`<sup>Required</sup> <a name="OpenaiComplianceWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.openaiComplianceWorkspaceId"></a>

```csharp
public string OpenaiComplianceWorkspaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettingsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiComplianceAccountSettings InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiComplianceAccount.IntegrationOpenaiComplianceAccountSettings">IntegrationOpenaiComplianceAccountSettings</a>

---



