# `integrationAnthropicUsageAndCostsAccount` Submodule <a name="`integrationAnthropicUsageAndCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationAnthropicUsageAndCostsAccount <a name="IntegrationAnthropicUsageAndCostsAccount" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account datadog_integration_anthropic_usage_and_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccount(Construct Scope, string Id, IntegrationAnthropicUsageAndCostsAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig">IntegrationAnthropicUsageAndCostsAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig">IntegrationAnthropicUsageAndCostsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationAnthropicUsageAndCostsAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows"></a>

```csharp
private void PutDataflows(IntegrationAnthropicUsageAndCostsAccountDataflows Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetDataflows"></a>

```csharp
private void ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationAnthropicUsageAndCostsAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationAnthropicUsageAndCostsAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationAnthropicUsageAndCostsAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationAnthropicUsageAndCostsAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationAnthropicUsageAndCostsAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationAnthropicUsageAndCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#import import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationAnthropicUsageAndCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authentication"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflows"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationAnthropicUsageAndCostsAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflowsInput"></a>

```csharp
public IResolvable|IntegrationAnthropicUsageAndCostsAccountDataflows DataflowsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationAnthropicUsageAndCostsAccountAuthentication <a name="IntegrationAnthropicUsageAndCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountAuthentication {
    IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth">AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_usage_and_costs_integration_account_bearer_token_auth IntegrationAnthropicUsageAndCostsAccount#anthropic_usage_and_costs_integration_account_bearer_token_auth}

---

### IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#auth_type IntegrationAnthropicUsageAndCostsAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token IntegrationAnthropicUsageAndCostsAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo IntegrationAnthropicUsageAndCostsAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo_version IntegrationAnthropicUsageAndCostsAccount#token_wo_version}

---

### IntegrationAnthropicUsageAndCostsAccountConfig <a name="IntegrationAnthropicUsageAndCostsAccountConfig" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationAnthropicUsageAndCostsAccountAuthentication Authentication,
    string Name,
    IntegrationAnthropicUsageAndCostsAccountDataflows Dataflows = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.authentication"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

Authentication configured on the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#authentication IntegrationAnthropicUsageAndCostsAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#name IntegrationAnthropicUsageAndCostsAccount#name}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dataflows"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflows Dataflows { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#dataflows IntegrationAnthropicUsageAndCostsAccount#dataflows}

---

### IntegrationAnthropicUsageAndCostsAccountDataflows <a name="IntegrationAnthropicUsageAndCostsAccountDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflows {
    IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics AnthropicCloudCostMetrics = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.property.anthropicCloudCostMetrics">AnthropicCloudCostMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data. |

---

##### `AnthropicCloudCostMetrics`<sup>Optional</sup> <a name="AnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.property.anthropicCloudCostMetrics"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics AnthropicCloudCostMetrics { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_cloud_cost_metrics IntegrationAnthropicUsageAndCostsAccount#anthropic_cloud_cost_metrics}

---

### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#enabled IntegrationAnthropicUsageAndCostsAccount#enabled}

---

### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus {

};
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics {

};
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus {

};
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics {

};
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus {

};
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">PutAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">ResetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="PutAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth(IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `ResetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="ResetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth">AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput">AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationAnthropicUsageAndCostsAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.status"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.enabled">Enabled</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.enabled"></a>

```csharp
public IResolvable Enabled { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.status"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.internalValue"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.enabled">Enabled</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.enabled"></a>

```csharp
public IResolvable Enabled { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.status"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.internalValue"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics">PutAnthropicCloudCostMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resetAnthropicCloudCostMetrics">ResetAnthropicCloudCostMetrics</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnthropicCloudCostMetrics` <a name="PutAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics"></a>

```csharp
private void PutAnthropicCloudCostMetrics(IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---

##### `ResetAnthropicCloudCostMetrics` <a name="ResetAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resetAnthropicCloudCostMetrics"></a>

```csharp
private void ResetAnthropicCloudCostMetrics()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetrics">AnthropicCloudCostMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicUsageMetrics">AnthropicUsageMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.claudeDailyUsageDoraMetrics">ClaudeDailyUsageDoraMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetricsInput">AnthropicCloudCostMetricsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AnthropicCloudCostMetrics`<sup>Required</sup> <a name="AnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetrics"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference AnthropicCloudCostMetrics { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference</a>

---

##### `AnthropicUsageMetrics`<sup>Required</sup> <a name="AnthropicUsageMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicUsageMetrics"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference AnthropicUsageMetrics { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference</a>

---

##### `ClaudeDailyUsageDoraMetrics`<sup>Required</sup> <a name="ClaudeDailyUsageDoraMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.claudeDailyUsageDoraMetrics"></a>

```csharp
public IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference ClaudeDailyUsageDoraMetrics { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference</a>

---

##### `AnthropicCloudCostMetricsInput`<sup>Optional</sup> <a name="AnthropicCloudCostMetricsInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetricsInput"></a>

```csharp
public IResolvable|IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics AnthropicCloudCostMetricsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationAnthropicUsageAndCostsAccountDataflows InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---



