# `aiGatewayModelGroup` Submodule <a name="`aiGatewayModelGroup` Submodule" id="@cdktn/provider-datadog.aiGatewayModelGroup"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayModelGroup <a name="AiGatewayModelGroup" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group | datadog_ai_gateway_model_group}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayModelGroup(Construct Scope, string Id, AiGatewayModelGroupConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig">AiGatewayModelGroupConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig">AiGatewayModelGroupConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode">ResetAllowFastMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt">ResetExpiresAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel">ResetMaxReasoningLevel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds">ResetModelIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds">ResetProviderIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs">ResetRoutingRuleSlugs</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetAllowFastMode` <a name="ResetAllowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode"></a>

```csharp
private void ResetAllowFastMode()
```

##### `ResetExpiresAt` <a name="ResetExpiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt"></a>

```csharp
private void ResetExpiresAt()
```

##### `ResetMaxReasoningLevel` <a name="ResetMaxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel"></a>

```csharp
private void ResetMaxReasoningLevel()
```

##### `ResetModelIds` <a name="ResetModelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds"></a>

```csharp
private void ResetModelIds()
```

##### `ResetProviderIds` <a name="ResetProviderIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds"></a>

```csharp
private void ResetProviderIds()
```

##### `ResetRoutingRuleSlugs` <a name="ResetRoutingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs"></a>

```csharp
private void ResetRoutingRuleSlugs()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayModelGroup.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayModelGroup.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayModelGroup.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

AiGatewayModelGroup.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AiGatewayModelGroup to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AiGatewayModelGroup that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayModelGroup to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired">Expired</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput">AllowFastModeInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput">ExpiresAtInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput">MaxReasoningLevelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput">ModelIdsInput</a></code> | <code>double[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput">ProviderIdsInput</a></code> | <code>double[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput">RoutingRuleSlugsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode">AllowFastMode</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt">ExpiresAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel">MaxReasoningLevel</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds">ModelIds</a></code> | <code>double[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds">ProviderIds</a></code> | <code>double[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs">RoutingRuleSlugs</a></code> | <code>string[]</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Expired`<sup>Required</sup> <a name="Expired" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired"></a>

```csharp
public IResolvable Expired { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `AllowFastModeInput`<sup>Optional</sup> <a name="AllowFastModeInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput"></a>

```csharp
public bool|IResolvable AllowFastModeInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `ExpiresAtInput`<sup>Optional</sup> <a name="ExpiresAtInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput"></a>

```csharp
public string ExpiresAtInput { get; }
```

- *Type:* string

---

##### `MaxReasoningLevelInput`<sup>Optional</sup> <a name="MaxReasoningLevelInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput"></a>

```csharp
public string MaxReasoningLevelInput { get; }
```

- *Type:* string

---

##### `ModelIdsInput`<sup>Optional</sup> <a name="ModelIdsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput"></a>

```csharp
public double[] ModelIdsInput { get; }
```

- *Type:* double[]

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ProviderIdsInput`<sup>Optional</sup> <a name="ProviderIdsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput"></a>

```csharp
public double[] ProviderIdsInput { get; }
```

- *Type:* double[]

---

##### `RoutingRuleSlugsInput`<sup>Optional</sup> <a name="RoutingRuleSlugsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput"></a>

```csharp
public string[] RoutingRuleSlugsInput { get; }
```

- *Type:* string[]

---

##### `AllowFastMode`<sup>Required</sup> <a name="AllowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode"></a>

```csharp
public bool|IResolvable AllowFastMode { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `ExpiresAt`<sup>Required</sup> <a name="ExpiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt"></a>

```csharp
public string ExpiresAt { get; }
```

- *Type:* string

---

##### `MaxReasoningLevel`<sup>Required</sup> <a name="MaxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel"></a>

```csharp
public string MaxReasoningLevel { get; }
```

- *Type:* string

---

##### `ModelIds`<sup>Required</sup> <a name="ModelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds"></a>

```csharp
public double[] ModelIds { get; }
```

- *Type:* double[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `ProviderIds`<sup>Required</sup> <a name="ProviderIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds"></a>

```csharp
public double[] ProviderIds { get; }
```

- *Type:* double[]

---

##### `RoutingRuleSlugs`<sup>Required</sup> <a name="RoutingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs"></a>

```csharp
public string[] RoutingRuleSlugs { get; }
```

- *Type:* string[]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayModelGroupConfig <a name="AiGatewayModelGroupConfig" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new AiGatewayModelGroupConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Name,
    bool|IResolvable AllowFastMode = null,
    string ExpiresAt = null,
    string MaxReasoningLevel = null,
    double[] ModelIds = null,
    double[] ProviderIds = null,
    string[] RoutingRuleSlugs = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name">Name</a></code> | <code>string</code> | Name of the model group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode">AllowFastMode</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt">ExpiresAt</a></code> | <code>string</code> | RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel">MaxReasoningLevel</a></code> | <code>string</code> | Maximum reasoning level permitted for requests that use the group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds">ModelIds</a></code> | <code>double[]</code> | IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds">ProviderIds</a></code> | <code>double[]</code> | IDs of selected providers. A provider selection covers the provider's current and future models. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs">RoutingRuleSlugs</a></code> | <code>string[]</code> | Slugs of selected routing rules, such as `coding-route`. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Name of the model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#name | AiGatewayModelGroup#name}

---

##### `AllowFastMode`<sup>Optional</sup> <a name="AllowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode"></a>

```csharp
public bool|IResolvable AllowFastMode { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#allow_fast_mode | AiGatewayModelGroup#allow_fast_mode}

---

##### `ExpiresAt`<sup>Optional</sup> <a name="ExpiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt"></a>

```csharp
public string ExpiresAt { get; set; }
```

- *Type:* string

RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial.

The API stores it in UTC at whole-second precision. It must be in the future when the model group is created; setting a past time on an existing model group expires it immediately. Remove the attribute to make the model group permanent again. Not supported on the default model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#expires_at | AiGatewayModelGroup#expires_at}

---

##### `MaxReasoningLevel`<sup>Optional</sup> <a name="MaxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel"></a>

```csharp
public string MaxReasoningLevel { get; set; }
```

- *Type:* string

Maximum reasoning level permitted for requests that use the group.

No group-specific limit applies when unset. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#max_reasoning_level | AiGatewayModelGroup#max_reasoning_level}

---

##### `ModelIds`<sup>Optional</sup> <a name="ModelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds"></a>

```csharp
public double[] ModelIds { get; set; }
```

- *Type:* double[]

IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#model_ids | AiGatewayModelGroup#model_ids}

---

##### `ProviderIds`<sup>Optional</sup> <a name="ProviderIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds"></a>

```csharp
public double[] ProviderIds { get; set; }
```

- *Type:* double[]

IDs of selected providers. A provider selection covers the provider's current and future models.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#provider_ids | AiGatewayModelGroup#provider_ids}

---

##### `RoutingRuleSlugs`<sup>Optional</sup> <a name="RoutingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs"></a>

```csharp
public string[] RoutingRuleSlugs { get; set; }
```

- *Type:* string[]

Slugs of selected routing rules, such as `coding-route`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#routing_rule_slugs | AiGatewayModelGroup#routing_rule_slugs}

---



