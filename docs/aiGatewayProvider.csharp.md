# `aiGatewayProvider` Submodule <a name="`aiGatewayProvider` Submodule" id="@cdktn/provider-datadog.aiGatewayProvider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayProvider <a name="AiGatewayProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider | datadog_ai_gateway_provider}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayProvider(Construct Scope, string Id, AiGatewayProviderConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig">AiGatewayProviderConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig">AiGatewayProviderConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig">PutIntegrationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetCostMultiplier">ResetCostMultiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationAccountId">ResetIntegrationAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationConfig">ResetIntegrationConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutIntegrationConfig` <a name="PutIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig"></a>

```csharp
private void PutIntegrationConfig(AiGatewayProviderIntegrationConfig Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---

##### `ResetCostMultiplier` <a name="ResetCostMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetCostMultiplier"></a>

```csharp
private void ResetCostMultiplier()
```

##### `ResetIntegrationAccountId` <a name="ResetIntegrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationAccountId"></a>

```csharp
private void ResetIntegrationAccountId()
```

##### `ResetIntegrationConfig` <a name="ResetIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationConfig"></a>

```csharp
private void ResetIntegrationConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayProvider.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayProvider.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayProvider.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayProvider.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayProvider to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfig">IntegrationConfig</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference">AiGatewayProviderIntegrationConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplierInput">CostMultiplierInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountIdInput">IntegrationAccountIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfigInput">IntegrationConfigInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProviderInput">KnownProviderInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slugInput">SlugInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplier">CostMultiplier</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountId">IntegrationAccountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProvider">KnownProvider</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slug">Slug</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `IntegrationConfig`<sup>Required</sup> <a name="IntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfig"></a>

```csharp
public AiGatewayProviderIntegrationConfigOutputReference IntegrationConfig { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference">AiGatewayProviderIntegrationConfigOutputReference</a>

---

##### `CostMultiplierInput`<sup>Optional</sup> <a name="CostMultiplierInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplierInput"></a>

```csharp
public double CostMultiplierInput { get; }
```

- *Type:* double

---

##### `IntegrationAccountIdInput`<sup>Optional</sup> <a name="IntegrationAccountIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountIdInput"></a>

```csharp
public string IntegrationAccountIdInput { get; }
```

- *Type:* string

---

##### `IntegrationConfigInput`<sup>Optional</sup> <a name="IntegrationConfigInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfigInput"></a>

```csharp
public IResolvable|AiGatewayProviderIntegrationConfig IntegrationConfigInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---

##### `KnownProviderInput`<sup>Optional</sup> <a name="KnownProviderInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProviderInput"></a>

```csharp
public string KnownProviderInput { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SlugInput`<sup>Optional</sup> <a name="SlugInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slugInput"></a>

```csharp
public string SlugInput { get; }
```

- *Type:* string

---

##### `CostMultiplier`<sup>Required</sup> <a name="CostMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplier"></a>

```csharp
public double CostMultiplier { get; }
```

- *Type:* double

---

##### `IntegrationAccountId`<sup>Required</sup> <a name="IntegrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountId"></a>

```csharp
public string IntegrationAccountId { get; }
```

- *Type:* string

---

##### `KnownProvider`<sup>Required</sup> <a name="KnownProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProvider"></a>

```csharp
public string KnownProvider { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Slug`<sup>Required</sup> <a name="Slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slug"></a>

```csharp
public string Slug { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayProviderConfig <a name="AiGatewayProviderConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayProviderConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string KnownProvider,
    string Name,
    string Slug,
    double CostMultiplier = null,
    string IntegrationAccountId = null,
    AiGatewayProviderIntegrationConfig IntegrationConfig = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.knownProvider">KnownProvider</a></code> | <code>string</code> | Provider implementation. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.slug">Slug</a></code> | <code>string</code> | Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.costMultiplier">CostMultiplier</a></code> | <code>double</code> | Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationAccountId">IntegrationAccountId</a></code> | <code>string</code> | ID of the integration account that holds the vendor credentials. Changing it forces a new provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationConfig">IntegrationConfig</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | Provider-specific integration settings. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `KnownProvider`<sup>Required</sup> <a name="KnownProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.knownProvider"></a>

```csharp
public string KnownProvider { get; set; }
```

- *Type:* string

Provider implementation.

Use `custom` for an OpenAI-compatible endpoint. Changing it forces a new provider. Valid values are `custom`, `anthropic`, `openai`, `azure_openai`, `bedrock`, `gemini`, `baseten`, `fireworks`, `together`, `typesafe`, `azure_foundry`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#known_provider | AiGatewayProvider#known_provider}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#name | AiGatewayProvider#name}

---

##### `Slug`<sup>Required</sup> <a name="Slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.slug"></a>

```csharp
public string Slug { get; set; }
```

- *Type:* string

Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#slug | AiGatewayProvider#slug}

---

##### `CostMultiplier`<sup>Optional</sup> <a name="CostMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.costMultiplier"></a>

```csharp
public double CostMultiplier { get; set; }
```

- *Type:* double

Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#cost_multiplier | AiGatewayProvider#cost_multiplier}

---

##### `IntegrationAccountId`<sup>Optional</sup> <a name="IntegrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationAccountId"></a>

```csharp
public string IntegrationAccountId { get; set; }
```

- *Type:* string

ID of the integration account that holds the vendor credentials. Changing it forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_account_id | AiGatewayProvider#integration_account_id}

---

##### `IntegrationConfig`<sup>Optional</sup> <a name="IntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationConfig"></a>

```csharp
public AiGatewayProviderIntegrationConfig IntegrationConfig { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

Provider-specific integration settings.

The API returns this block for every `custom` provider, so it is computed when unset. Changing any field forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_config | AiGatewayProvider#integration_config}

---

### AiGatewayProviderIntegrationConfig <a name="AiGatewayProviderIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayProviderIntegrationConfig {
    string BedrockRegion = null,
    string FoundryProject = null,
    string FoundryResourceId = null,
    string Location = null,
    string ProjectId = null,
    string[] SupportedOperations = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.bedrockRegion">BedrockRegion</a></code> | <code>string</code> | AWS region, for `bedrock` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryProject">FoundryProject</a></code> | <code>string</code> | Azure AI Foundry project name, for `azure_foundry` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryResourceId">FoundryResourceId</a></code> | <code>string</code> | ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.location">Location</a></code> | <code>string</code> | GCP location, for `gemini` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.projectId">ProjectId</a></code> | <code>string</code> | GCP project ID, for `gemini` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.supportedOperations">SupportedOperations</a></code> | <code>string[]</code> | Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`. |

---

##### `BedrockRegion`<sup>Optional</sup> <a name="BedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.bedrockRegion"></a>

```csharp
public string BedrockRegion { get; set; }
```

- *Type:* string

AWS region, for `bedrock` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#bedrock_region | AiGatewayProvider#bedrock_region}

---

##### `FoundryProject`<sup>Optional</sup> <a name="FoundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryProject"></a>

```csharp
public string FoundryProject { get; set; }
```

- *Type:* string

Azure AI Foundry project name, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_project | AiGatewayProvider#foundry_project}

---

##### `FoundryResourceId`<sup>Optional</sup> <a name="FoundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryResourceId"></a>

```csharp
public string FoundryResourceId { get; set; }
```

- *Type:* string

ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_resource_id | AiGatewayProvider#foundry_resource_id}

---

##### `Location`<sup>Optional</sup> <a name="Location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.location"></a>

```csharp
public string Location { get; set; }
```

- *Type:* string

GCP location, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#location | AiGatewayProvider#location}

---

##### `ProjectId`<sup>Optional</sup> <a name="ProjectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.projectId"></a>

```csharp
public string ProjectId { get; set; }
```

- *Type:* string

GCP project ID, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#project_id | AiGatewayProvider#project_id}

---

##### `SupportedOperations`<sup>Optional</sup> <a name="SupportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.supportedOperations"></a>

```csharp
public string[] SupportedOperations { get; set; }
```

- *Type:* string[]

Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#supported_operations | AiGatewayProvider#supported_operations}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayProviderIntegrationConfigOutputReference <a name="AiGatewayProviderIntegrationConfigOutputReference" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayProviderIntegrationConfigOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetBedrockRegion">ResetBedrockRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryProject">ResetFoundryProject</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryResourceId">ResetFoundryResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetLocation">ResetLocation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetProjectId">ResetProjectId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetSupportedOperations">ResetSupportedOperations</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBedrockRegion` <a name="ResetBedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetBedrockRegion"></a>

```csharp
private void ResetBedrockRegion()
```

##### `ResetFoundryProject` <a name="ResetFoundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryProject"></a>

```csharp
private void ResetFoundryProject()
```

##### `ResetFoundryResourceId` <a name="ResetFoundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryResourceId"></a>

```csharp
private void ResetFoundryResourceId()
```

##### `ResetLocation` <a name="ResetLocation" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetLocation"></a>

```csharp
private void ResetLocation()
```

##### `ResetProjectId` <a name="ResetProjectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetProjectId"></a>

```csharp
private void ResetProjectId()
```

##### `ResetSupportedOperations` <a name="ResetSupportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetSupportedOperations"></a>

```csharp
private void ResetSupportedOperations()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegionInput">BedrockRegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProjectInput">FoundryProjectInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceIdInput">FoundryResourceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.locationInput">LocationInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectIdInput">ProjectIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperationsInput">SupportedOperationsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegion">BedrockRegion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProject">FoundryProject</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceId">FoundryResourceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.location">Location</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectId">ProjectId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperations">SupportedOperations</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `BedrockRegionInput`<sup>Optional</sup> <a name="BedrockRegionInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegionInput"></a>

```csharp
public string BedrockRegionInput { get; }
```

- *Type:* string

---

##### `FoundryProjectInput`<sup>Optional</sup> <a name="FoundryProjectInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProjectInput"></a>

```csharp
public string FoundryProjectInput { get; }
```

- *Type:* string

---

##### `FoundryResourceIdInput`<sup>Optional</sup> <a name="FoundryResourceIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceIdInput"></a>

```csharp
public string FoundryResourceIdInput { get; }
```

- *Type:* string

---

##### `LocationInput`<sup>Optional</sup> <a name="LocationInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.locationInput"></a>

```csharp
public string LocationInput { get; }
```

- *Type:* string

---

##### `ProjectIdInput`<sup>Optional</sup> <a name="ProjectIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectIdInput"></a>

```csharp
public string ProjectIdInput { get; }
```

- *Type:* string

---

##### `SupportedOperationsInput`<sup>Optional</sup> <a name="SupportedOperationsInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperationsInput"></a>

```csharp
public string[] SupportedOperationsInput { get; }
```

- *Type:* string[]

---

##### `BedrockRegion`<sup>Required</sup> <a name="BedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegion"></a>

```csharp
public string BedrockRegion { get; }
```

- *Type:* string

---

##### `FoundryProject`<sup>Required</sup> <a name="FoundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProject"></a>

```csharp
public string FoundryProject { get; }
```

- *Type:* string

---

##### `FoundryResourceId`<sup>Required</sup> <a name="FoundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceId"></a>

```csharp
public string FoundryResourceId { get; }
```

- *Type:* string

---

##### `Location`<sup>Required</sup> <a name="Location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.location"></a>

```csharp
public string Location { get; }
```

- *Type:* string

---

##### `ProjectId`<sup>Required</sup> <a name="ProjectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectId"></a>

```csharp
public string ProjectId { get; }
```

- *Type:* string

---

##### `SupportedOperations`<sup>Required</sup> <a name="SupportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperations"></a>

```csharp
public string[] SupportedOperations { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.internalValue"></a>

```csharp
public IResolvable|AiGatewayProviderIntegrationConfig InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---



