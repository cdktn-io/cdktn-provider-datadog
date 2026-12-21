# `integrationOpenaiUsageAndCostsAccount` Submodule <a name="`integrationOpenaiUsageAndCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiUsageAndCostsAccount <a name="IntegrationOpenaiUsageAndCostsAccount" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account datadog_integration_openai_usage_and_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccount(Construct Scope, string Id, IntegrationOpenaiUsageAndCostsAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig">IntegrationOpenaiUsageAndCostsAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig">IntegrationOpenaiUsageAndCostsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationOpenaiUsageAndCostsAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows"></a>

```csharp
private void PutDataflows(IntegrationOpenaiUsageAndCostsAccountDataflows Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings"></a>

```csharp
private void PutSettings(IntegrationOpenaiUsageAndCostsAccountSettings Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.resetDataflows"></a>

```csharp
private void ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiUsageAndCostsAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiUsageAndCostsAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiUsageAndCostsAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiUsageAndCostsAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationOpenaiUsageAndCostsAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationOpenaiUsageAndCostsAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationOpenaiUsageAndCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#import import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiUsageAndCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference">IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settingsInput">SettingsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authentication"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflows"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settings"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference Settings { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference">IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.dataflowsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountDataflows DataflowsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.settingsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountSettings SettingsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiUsageAndCostsAccountAuthentication <a name="IntegrationOpenaiUsageAndCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountAuthentication {
    IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth">OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#open_ai_usage_and_costs_integration_account_bearer_token_auth IntegrationOpenaiUsageAndCostsAccount#open_ai_usage_and_costs_integration_account_bearer_token_auth}

---

### IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | An admin-scoped OpenAI API key. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | An admin-scoped OpenAI API key. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#auth_type IntegrationOpenaiUsageAndCostsAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token IntegrationOpenaiUsageAndCostsAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

An admin-scoped OpenAI API key.

Create it on the [Admin keys page](https://platform.openai.com/settings/organization/admin-keys) of your OpenAI organization settings. Project-scoped and standard keys cannot read organization usage or costs. Admin keys cannot call model endpoints; to run evaluations in LLM Observability, use the OpenAI Model Inference integration. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo IntegrationOpenaiUsageAndCostsAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#token_wo_version IntegrationOpenaiUsageAndCostsAccount#token_wo_version}

---

### IntegrationOpenaiUsageAndCostsAccountConfig <a name="IntegrationOpenaiUsageAndCostsAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationOpenaiUsageAndCostsAccountAuthentication Authentication,
    string Name,
    IntegrationOpenaiUsageAndCostsAccountSettings Settings,
    IntegrationOpenaiUsageAndCostsAccountDataflows Dataflows = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | Settings configured on the OpenAI Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.authentication"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

Authentication configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#authentication IntegrationOpenaiUsageAndCostsAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#name IntegrationOpenaiUsageAndCostsAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.settings"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountSettings Settings { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

Settings configured on the OpenAI Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#settings IntegrationOpenaiUsageAndCostsAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountConfig.property.dataflows"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflows Dataflows { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

Data Datadog collects from OpenAI Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#dataflows IntegrationOpenaiUsageAndCostsAccount#dataflows}

---

### IntegrationOpenaiUsageAndCostsAccountDataflows <a name="IntegrationOpenaiUsageAndCostsAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflows {
    IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData OpenaiCloudCostData = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.property.openaiCloudCostData">OpenaiCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included. |

---

##### `OpenaiCloudCostData`<sup>Optional</sup> <a name="OpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows.property.openaiCloudCostData"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData OpenaiCloudCostData { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

OpenAI organization costs, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). See [collected data](https://docs.datadoghq.com/cloud_cost_management/saas_costs/?tab=openai#data-collected) for what is included.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#openai_cloud_cost_data IntegrationOpenaiUsageAndCostsAccount#openai_cloud_cost_data}

---

### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#enabled IntegrationOpenaiUsageAndCostsAccount#enabled}

---

### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus {

};
```


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics {

};
```


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus {

};
```


### IntegrationOpenaiUsageAndCostsAccountSettings <a name="IntegrationOpenaiUsageAndCostsAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountSettings {
    string CustomTags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.property.customTags">CustomTags</a></code> | <code>string</code> | Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`. |

---

##### `CustomTags`<sup>Optional</sup> <a name="CustomTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings.property.customTags"></a>

```csharp
public string CustomTags { get; set; }
```

- *Type:* string

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_usage_and_costs_account#custom_tags IntegrationOpenaiUsageAndCostsAccount#custom_tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">PutOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">ResetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="PutOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth(IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.putOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `ResetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="ResetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.resetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth">OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput">OpenAiUsageAndCostsIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference OpenAiUsageAndCostsIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `OpenAiUsageAndCostsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="OpenAiUsageAndCostsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.openAiUsageAndCostsIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth OpenAiUsageAndCostsIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationOpenaiUsageAndCostsAccountAuthenticationOpenAiUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountAuthentication">IntegrationOpenaiUsageAndCostsAccountAuthentication</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataStatus</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.enabled">Enabled</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.enabled"></a>

```csharp
public IResolvable Enabled { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetrics</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsStatus</a>

---


### IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData">PutOpenaiCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resetOpenaiCloudCostData">ResetOpenaiCloudCostData</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenaiCloudCostData` <a name="PutOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData"></a>

```csharp
private void PutOpenaiCloudCostData(IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.putOpenaiCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---

##### `ResetOpenaiCloudCostData` <a name="ResetOpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.resetOpenaiCloudCostData"></a>

```csharp
private void ResetOpenaiCloudCostData()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostData">OpenaiCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiUsageMetrics">OpenaiUsageMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostDataInput">OpenaiCloudCostDataInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenaiCloudCostData`<sup>Required</sup> <a name="OpenaiCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostData"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference OpenaiCloudCostData { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostDataOutputReference</a>

---

##### `OpenaiUsageMetrics`<sup>Required</sup> <a name="OpenaiUsageMetrics" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiUsageMetrics"></a>

```csharp
public IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference OpenaiUsageMetrics { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiUsageMetricsOutputReference</a>

---

##### `OpenaiCloudCostDataInput`<sup>Optional</sup> <a name="OpenaiCloudCostDataInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.openaiCloudCostDataInput"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData OpenaiCloudCostDataInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData">IntegrationOpenaiUsageAndCostsAccountDataflowsOpenaiCloudCostData</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountDataflows InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountDataflows">IntegrationOpenaiUsageAndCostsAccountDataflows</a>

---


### IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference <a name="IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resetCustomTags">ResetCustomTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCustomTags` <a name="ResetCustomTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.resetCustomTags"></a>

```csharp
private void ResetCustomTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTagsInput">CustomTagsInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTags">CustomTags</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CustomTagsInput`<sup>Optional</sup> <a name="CustomTagsInput" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTagsInput"></a>

```csharp
public string CustomTagsInput { get; }
```

- *Type:* string

---

##### `CustomTags`<sup>Required</sup> <a name="CustomTags" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.customTags"></a>

```csharp
public string CustomTags { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettingsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiUsageAndCostsAccountSettings InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiUsageAndCostsAccount.IntegrationOpenaiUsageAndCostsAccountSettings">IntegrationOpenaiUsageAndCostsAccountSettings</a>

---



