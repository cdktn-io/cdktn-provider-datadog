# `integrationTemporalCloudOpenmetricsAccount` Submodule <a name="`integrationTemporalCloudOpenmetricsAccount` Submodule" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationTemporalCloudOpenmetricsAccount <a name="IntegrationTemporalCloudOpenmetricsAccount" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account | datadog_integration_temporal_cloud_openmetrics_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccount(Construct Scope, string Id, IntegrationTemporalCloudOpenmetricsAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig">IntegrationTemporalCloudOpenmetricsAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig">IntegrationTemporalCloudOpenmetricsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putSettings">PutSettings</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationTemporalCloudOpenmetricsAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putSettings"></a>

```csharp
private void PutSettings(IntegrationTemporalCloudOpenmetricsAccountSettings Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationTemporalCloudOpenmetricsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationTemporalCloudOpenmetricsAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationTemporalCloudOpenmetricsAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationTemporalCloudOpenmetricsAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationTemporalCloudOpenmetricsAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationTemporalCloudOpenmetricsAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationTemporalCloudOpenmetricsAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationTemporalCloudOpenmetricsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationTemporalCloudOpenmetricsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference">IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference">IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.settingsInput">SettingsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.authentication"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference">IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.dataflows"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.settings"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference Settings { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference">IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationTemporalCloudOpenmetricsAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.settingsInput"></a>

```csharp
public IResolvable|IntegrationTemporalCloudOpenmetricsAccountSettings SettingsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationTemporalCloudOpenmetricsAccountAuthentication <a name="IntegrationTemporalCloudOpenmetricsAccountAuthentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountAuthentication {
    IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#temporal_cloud_open_metrics_integration_account_bearer_token_auth | IntegrationTemporalCloudOpenmetricsAccount#temporal_cloud_open_metrics_integration_account_bearer_token_auth}

---

### IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth <a name="IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | Secret token used to authenticate with Temporal Cloud. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | Secret token used to authenticate with Temporal Cloud. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#auth_type | IntegrationTemporalCloudOpenmetricsAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

Secret token used to authenticate with Temporal Cloud.

Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token | IntegrationTemporalCloudOpenmetricsAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

Secret token used to authenticate with Temporal Cloud.

This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token_wo | IntegrationTemporalCloudOpenmetricsAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#token_wo_version | IntegrationTemporalCloudOpenmetricsAccount#token_wo_version}

---

### IntegrationTemporalCloudOpenmetricsAccountConfig <a name="IntegrationTemporalCloudOpenmetricsAccountConfig" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationTemporalCloudOpenmetricsAccountAuthentication Authentication,
    string Name,
    IntegrationTemporalCloudOpenmetricsAccountSettings Settings
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a></code> | Authentication configured on the Temporal Cloud OpenMetrics integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the Temporal Cloud OpenMetrics integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a></code> | Settings configured on the Temporal Cloud OpenMetrics integration account. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.authentication"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a>

Authentication configured on the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#authentication | IntegrationTemporalCloudOpenmetricsAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#name | IntegrationTemporalCloudOpenmetricsAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountConfig.property.settings"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountSettings Settings { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a>

Settings configured on the Temporal Cloud OpenMetrics integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#settings | IntegrationTemporalCloudOpenmetricsAccount#settings}

---

### IntegrationTemporalCloudOpenmetricsAccountDataflows <a name="IntegrationTemporalCloudOpenmetricsAccountDataflows" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountDataflows {

};
```


### IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics {

};
```


### IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus {

};
```


### IntegrationTemporalCloudOpenmetricsAccountSettings <a name="IntegrationTemporalCloudOpenmetricsAccountSettings" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountSettings {
    bool|IResolvable IncludeOptInLabels = null,
    string NamespacesToInclude = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.property.includeOptInLabels">IncludeOptInLabels</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | When enabled, Datadog collects Temporal Cloud's [opt-in labels](https://docs.temporal.io/cloud/metrics/openmetrics/metrics-reference#opt-in-labels) (activity type, worker deployment name, and worker build ID) for more granularity on your existing metrics. Enabling them may increase metric collection latency. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.property.namespacesToInclude">NamespacesToInclude</a></code> | <code>string</code> | Comma-separated list of Temporal Cloud namespaces to collect metrics for. |

---

##### `IncludeOptInLabels`<sup>Optional</sup> <a name="IncludeOptInLabels" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.property.includeOptInLabels"></a>

```csharp
public bool|IResolvable IncludeOptInLabels { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

When enabled, Datadog collects Temporal Cloud's [opt-in labels](https://docs.temporal.io/cloud/metrics/openmetrics/metrics-reference#opt-in-labels) (activity type, worker deployment name, and worker build ID) for more granularity on your existing metrics. Enabling them may increase metric collection latency.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#include_opt_in_labels | IntegrationTemporalCloudOpenmetricsAccount#include_opt_in_labels}

---

##### `NamespacesToInclude`<sup>Optional</sup> <a name="NamespacesToInclude" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings.property.namespacesToInclude"></a>

```csharp
public string NamespacesToInclude { get; set; }
```

- *Type:* string

Comma-separated list of Temporal Cloud namespaces to collect metrics for.

An entry can use `*` as a wildcard. For example, `prod-*` matches every namespace starting with `prod-`. Empty or absent when metrics are collected for all namespaces.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_temporal_cloud_openmetrics_account#namespaces_to_include | IntegrationTemporalCloudOpenmetricsAccount#namespaces_to_include}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">PutTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resetTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">ResetTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth` <a name="PutTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth(IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.putTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a>

---

##### `ResetTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth` <a name="ResetTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.resetTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuthInput">TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.temporalCloudOpenMetricsIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth TemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationTemporalCloudOpenmetricsAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthentication">IntegrationTemporalCloudOpenmetricsAccountAuthentication</a>

---


### IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth">IntegrationTemporalCloudOpenmetricsAccountAuthenticationTemporalCloudOpenMetricsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.temporalCloudOpenmetricsMetrics">TemporalCloudOpenmetricsMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows">IntegrationTemporalCloudOpenmetricsAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `TemporalCloudOpenmetricsMetrics`<sup>Required</sup> <a name="TemporalCloudOpenmetricsMetrics" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.temporalCloudOpenmetricsMetrics"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference TemporalCloudOpenmetricsMetrics { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountDataflows InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflows">IntegrationTemporalCloudOpenmetricsAccountDataflows</a>

---


### IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.enabled">Enabled</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.enabled"></a>

```csharp
public IResolvable Enabled { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.status"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsOutputReference.property.internalValue"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetrics</a>

---


### IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus">IntegrationTemporalCloudOpenmetricsAccountDataflowsTemporalCloudOpenmetricsMetricsStatus</a>

---


### IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference <a name="IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resetIncludeOptInLabels">ResetIncludeOptInLabels</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resetNamespacesToInclude">ResetNamespacesToInclude</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIncludeOptInLabels` <a name="ResetIncludeOptInLabels" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resetIncludeOptInLabels"></a>

```csharp
private void ResetIncludeOptInLabels()
```

##### `ResetNamespacesToInclude` <a name="ResetNamespacesToInclude" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.resetNamespacesToInclude"></a>

```csharp
private void ResetNamespacesToInclude()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.includeOptInLabelsInput">IncludeOptInLabelsInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.namespacesToIncludeInput">NamespacesToIncludeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.includeOptInLabels">IncludeOptInLabels</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.namespacesToInclude">NamespacesToInclude</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `IncludeOptInLabelsInput`<sup>Optional</sup> <a name="IncludeOptInLabelsInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.includeOptInLabelsInput"></a>

```csharp
public bool|IResolvable IncludeOptInLabelsInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `NamespacesToIncludeInput`<sup>Optional</sup> <a name="NamespacesToIncludeInput" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.namespacesToIncludeInput"></a>

```csharp
public string NamespacesToIncludeInput { get; }
```

- *Type:* string

---

##### `IncludeOptInLabels`<sup>Required</sup> <a name="IncludeOptInLabels" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.includeOptInLabels"></a>

```csharp
public bool|IResolvable IncludeOptInLabels { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `NamespacesToInclude`<sup>Required</sup> <a name="NamespacesToInclude" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.namespacesToInclude"></a>

```csharp
public string NamespacesToInclude { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettingsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationTemporalCloudOpenmetricsAccountSettings InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationTemporalCloudOpenmetricsAccount.IntegrationTemporalCloudOpenmetricsAccountSettings">IntegrationTemporalCloudOpenmetricsAccountSettings</a>

---



