# `featureFlag` Submodule <a name="`featureFlag` Submodule" id="@cdktn/provider-datadog.featureFlag"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### FeatureFlag <a name="FeatureFlag" id="@cdktn/provider-datadog.featureFlag.FeatureFlag"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag | datadog_feature_flag}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new FeatureFlag(Construct Scope, string Id, FeatureFlagConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig">FeatureFlagConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig">FeatureFlagConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants">PutVariants</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDefaultVariantKey">ResetDefaultVariantKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDistributionChannel">ResetDistributionChannel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetJsonSchema">ResetJsonSchema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetRequireApproval">ResetRequireApproval</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutVariants` <a name="PutVariants" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants"></a>

```csharp
private void PutVariants(IResolvable|System.Collections.Generic.IDictionary<string, FeatureFlagVariants> Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|System.Collections.Generic.IDictionary<string, <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>>

---

##### `ResetDefaultVariantKey` <a name="ResetDefaultVariantKey" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDefaultVariantKey"></a>

```csharp
private void ResetDefaultVariantKey()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDescription"></a>

```csharp
private void ResetDescription()
```

##### `ResetDistributionChannel` <a name="ResetDistributionChannel" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDistributionChannel"></a>

```csharp
private void ResetDistributionChannel()
```

##### `ResetJsonSchema` <a name="ResetJsonSchema" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetJsonSchema"></a>

```csharp
private void ResetJsonSchema()
```

##### `ResetRequireApproval` <a name="ResetRequireApproval" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetRequireApproval"></a>

```csharp
private void ResetRequireApproval()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetTags"></a>

```csharp
private void ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a FeatureFlag resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

FeatureFlag.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

FeatureFlag.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

FeatureFlag.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

FeatureFlag.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a FeatureFlag resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the FeatureFlag to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing FeatureFlag that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the FeatureFlag to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.archived">Archived</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformManaged">TerraformManaged</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variants">Variants</a></code> | <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap">FeatureFlagVariantsMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKeyInput">DefaultVariantKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.descriptionInput">DescriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannelInput">DistributionChannelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchemaInput">JsonSchemaInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApprovalInput">RequireApprovalInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tagsInput">TagsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueTypeInput">ValueTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variantsInput">VariantsInput</a></code> | <code>Io.Cdktn.IResolvable\|System.Collections.Generic.IDictionary<string, <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKey">DefaultVariantKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.description">Description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannel">DistributionChannel</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchema">JsonSchema</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApproval">RequireApproval</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tags">Tags</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueType">ValueType</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Archived`<sup>Required</sup> <a name="Archived" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.archived"></a>

```csharp
public IResolvable Archived { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `TerraformManaged`<sup>Required</sup> <a name="TerraformManaged" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformManaged"></a>

```csharp
public IResolvable TerraformManaged { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Variants`<sup>Required</sup> <a name="Variants" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variants"></a>

```csharp
public FeatureFlagVariantsMap Variants { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap">FeatureFlagVariantsMap</a>

---

##### `DefaultVariantKeyInput`<sup>Optional</sup> <a name="DefaultVariantKeyInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKeyInput"></a>

```csharp
public string DefaultVariantKeyInput { get; }
```

- *Type:* string

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.descriptionInput"></a>

```csharp
public string DescriptionInput { get; }
```

- *Type:* string

---

##### `DistributionChannelInput`<sup>Optional</sup> <a name="DistributionChannelInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannelInput"></a>

```csharp
public string DistributionChannelInput { get; }
```

- *Type:* string

---

##### `JsonSchemaInput`<sup>Optional</sup> <a name="JsonSchemaInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchemaInput"></a>

```csharp
public string JsonSchemaInput { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `RequireApprovalInput`<sup>Optional</sup> <a name="RequireApprovalInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApprovalInput"></a>

```csharp
public bool|IResolvable RequireApprovalInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tagsInput"></a>

```csharp
public string[] TagsInput { get; }
```

- *Type:* string[]

---

##### `ValueTypeInput`<sup>Optional</sup> <a name="ValueTypeInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueTypeInput"></a>

```csharp
public string ValueTypeInput { get; }
```

- *Type:* string

---

##### `VariantsInput`<sup>Optional</sup> <a name="VariantsInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variantsInput"></a>

```csharp
public IResolvable|System.Collections.Generic.IDictionary<string, FeatureFlagVariants> VariantsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|System.Collections.Generic.IDictionary<string, <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>>

---

##### `DefaultVariantKey`<sup>Required</sup> <a name="DefaultVariantKey" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKey"></a>

```csharp
public string DefaultVariantKey { get; }
```

- *Type:* string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.description"></a>

```csharp
public string Description { get; }
```

- *Type:* string

---

##### `DistributionChannel`<sup>Required</sup> <a name="DistributionChannel" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannel"></a>

```csharp
public string DistributionChannel { get; }
```

- *Type:* string

---

##### `JsonSchema`<sup>Required</sup> <a name="JsonSchema" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchema"></a>

```csharp
public string JsonSchema { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `RequireApproval`<sup>Required</sup> <a name="RequireApproval" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApproval"></a>

```csharp
public bool|IResolvable RequireApproval { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tags"></a>

```csharp
public string[] Tags { get; }
```

- *Type:* string[]

---

##### `ValueType`<sup>Required</sup> <a name="ValueType" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueType"></a>

```csharp
public string ValueType { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### FeatureFlagConfig <a name="FeatureFlagConfig" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new FeatureFlagConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Key,
    string Name,
    string ValueType,
    IResolvable|System.Collections.Generic.IDictionary<string, FeatureFlagVariants> Variants,
    string DefaultVariantKey = null,
    string Description = null,
    string DistributionChannel = null,
    string JsonSchema = null,
    bool|IResolvable RequireApproval = null,
    string[] Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.key">Key</a></code> | <code>string</code> | Stable flag key used by applications. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.name">Name</a></code> | <code>string</code> | Display name of the flag. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.valueType">ValueType</a></code> | <code>string</code> | Variant value type. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.variants">Variants</a></code> | <code>Io.Cdktn.IResolvable\|System.Collections.Generic.IDictionary<string, <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>></code> | Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes). |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.defaultVariantKey">DefaultVariantKey</a></code> | <code>string</code> | Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.description">Description</a></code> | <code>string</code> | Description of the flag. Removing this attribute clears it. Defaults to `""`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.distributionChannel">DistributionChannel</a></code> | <code>string</code> | SDK availability. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.jsonSchema">JsonSchema</a></code> | <code>string</code> | JSON schema for JSON-type variant values. Removing this attribute clears the schema. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.requireApproval">RequireApproval</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether UI changes to this flag require approval. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.tags">Tags</a></code> | <code>string[]</code> | Complete set of tags, including any `team:<team-handle>` tag that sets the owning team. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Stable flag key used by applications.

Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#key | FeatureFlag#key}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Display name of the flag. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name | FeatureFlag#name}

---

##### `ValueType`<sup>Required</sup> <a name="ValueType" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.valueType"></a>

```csharp
public string ValueType { get; set; }
```

- *Type:* string

Variant value type.

Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. Valid values are `BOOLEAN`, `INTEGER`, `NUMERIC`, `STRING`, `JSON`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value_type | FeatureFlag#value_type}

---

##### `Variants`<sup>Required</sup> <a name="Variants" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.variants"></a>

```csharp
public IResolvable|System.Collections.Generic.IDictionary<string, FeatureFlagVariants> Variants { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|System.Collections.Generic.IDictionary<string, <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>>

Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes).

Boolean flags require one true and one false variant. Use the optional default_variant_key to choose the initial default variant of the environments that exist at creation. A name cannot move from one existing variant to another in the same apply (for example, swapping two names); rename through an unused name in separate applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#variants | FeatureFlag#variants}

---

##### `DefaultVariantKey`<sup>Optional</sup> <a name="DefaultVariantKey" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.defaultVariantKey"></a>

```csharp
public string DefaultVariantKey { get; set; }
```

- *Type:* string

Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag.

Must match a key in variants. When omitted, creation uses the API's implicit default: the true variant for BOOLEAN flags (the Datadog UI instead starts new BOOLEAN flags on false), otherwise the alphabetically first variant key. Applies only at creation: environments created later don't use it, and each environment's default is then managed in Datadog. Changing it, or adding it to a flag that already exists, fails at plan time; the flag is never replaced. Removing it from the configuration changes nothing; state keeps the value used at creation. It is not returned by Datadog, so import leaves it unset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#default_variant_key | FeatureFlag#default_variant_key}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.description"></a>

```csharp
public string Description { get; set; }
```

- *Type:* string

Description of the flag. Removing this attribute clears it. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#description | FeatureFlag#description}

---

##### `DistributionChannel`<sup>Optional</sup> <a name="DistributionChannel" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.distributionChannel"></a>

```csharp
public string DistributionChannel { get; set; }
```

- *Type:* string

SDK availability.

When omitted, creation uses the server default and updates preserve the current availability. Valid values are `ALL`, `CLIENT`, `SERVER`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#distribution_channel | FeatureFlag#distribution_channel}

---

##### `JsonSchema`<sup>Optional</sup> <a name="JsonSchema" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.jsonSchema"></a>

```csharp
public string JsonSchema { get; set; }
```

- *Type:* string

JSON schema for JSON-type variant values. Removing this attribute clears the schema.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#json_schema | FeatureFlag#json_schema}

---

##### `RequireApproval`<sup>Optional</sup> <a name="RequireApproval" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.requireApproval"></a>

```csharp
public bool|IResolvable RequireApproval { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether UI changes to this flag require approval.

When omitted, creation uses the server default and updates preserve the current setting. Terraform applies synchronously using the caller's approval override permission, even when this setting is true. Disabling approval requires approval override permission.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#require_approval | FeatureFlag#require_approval}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.tags"></a>

```csharp
public string[] Tags { get; set; }
```

- *Type:* string[]

Complete set of tags, including any `team:<team-handle>` tag that sets the owning team.

Removing this attribute clears all tags, including the owning team.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#tags | FeatureFlag#tags}

---

### FeatureFlagVariants <a name="FeatureFlagVariants" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new FeatureFlagVariants {
    string Name,
    string Value
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.name">Name</a></code> | <code>string</code> | Unique, nonempty display name within the flag, at most 200 UTF-8 bytes. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.value">Value</a></code> | <code>string</code> | JSON-encoded variant value, typically jsonencode(...). JSON flags require an object. STRING values may be empty. Boolean values cannot change in place. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Unique, nonempty display name within the flag, at most 200 UTF-8 bytes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name | FeatureFlag#name}

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.value"></a>

```csharp
public string Value { get; set; }
```

- *Type:* string

JSON-encoded variant value, typically jsonencode(...). JSON flags require an object. STRING values may be empty. Boolean values cannot change in place.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value | FeatureFlag#value}

---

## Classes <a name="Classes" id="Classes"></a>

### FeatureFlagVariantsMap <a name="FeatureFlagVariantsMap" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new FeatureFlagVariantsMap(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get">Get</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get"></a>

```csharp
private FeatureFlagVariantsOutputReference Get(string Key)
```

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get.parameter.key"></a>

- *Type:* string

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|System.Collections.Generic.IDictionary<string, <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.internalValue"></a>

```csharp
public IResolvable|System.Collections.Generic.IDictionary<string, FeatureFlagVariants> InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|System.Collections.Generic.IDictionary<string, <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>>

---


### FeatureFlagVariantsOutputReference <a name="FeatureFlagVariantsOutputReference" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new FeatureFlagVariantsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, string ComplexObjectKey);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.complexObjectKey">ComplexObjectKey</a></code> | <code>string</code> | the key of this item in the map. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectKey`<sup>Required</sup> <a name="ComplexObjectKey" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* string

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.valueInput">ValueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.value">Value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.valueInput"></a>

```csharp
public string ValueInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.value"></a>

```csharp
public string Value { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|FeatureFlagVariants InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>

---



