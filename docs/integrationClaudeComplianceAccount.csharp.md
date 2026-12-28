# `integrationClaudeComplianceAccount` Submodule <a name="`integrationClaudeComplianceAccount` Submodule" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationClaudeComplianceAccount <a name="IntegrationClaudeComplianceAccount" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account | datadog_integration_claude_compliance_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccount(Construct Scope, string Id, IntegrationClaudeComplianceAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig">IntegrationClaudeComplianceAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig">IntegrationClaudeComplianceAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationClaudeComplianceAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationClaudeComplianceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationClaudeComplianceAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationClaudeComplianceAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationClaudeComplianceAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationClaudeComplianceAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationClaudeComplianceAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationClaudeComplianceAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationClaudeComplianceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationClaudeComplianceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference">IntegrationClaudeComplianceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference">IntegrationClaudeComplianceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authentication"></a>

```csharp
public IntegrationClaudeComplianceAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference">IntegrationClaudeComplianceAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.dataflows"></a>

```csharp
public IntegrationClaudeComplianceAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference">IntegrationClaudeComplianceAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationClaudeComplianceAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationClaudeComplianceAccountAuthentication <a name="IntegrationClaudeComplianceAccountAuthentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountAuthentication {
    IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth ClaudeComplianceIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.property.claudeComplianceIntegrationAccountBearerTokenAuth">ClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `ClaudeComplianceIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="ClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication.property.claudeComplianceIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth ClaudeComplianceIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#claude_compliance_integration_account_bearer_token_auth | IntegrationClaudeComplianceAccount#claude_compliance_integration_account_bearer_token_auth}

---

### IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth <a name="IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`). |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`). |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#auth_type | IntegrationClaudeComplianceAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`).

Generate an Admin API key in the Anthropic Console under **Organization settings > API keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token | IntegrationClaudeComplianceAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

Anthropic Admin API key (prefix `sk-ant-admin01-`) with the `read:compliance_activities` scope, or a dedicated Compliance Access key (prefix `sk-ant-api01-`).

Generate an Admin API key in the Anthropic Console under **Organization settings > API keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token_wo | IntegrationClaudeComplianceAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#token_wo_version | IntegrationClaudeComplianceAccount#token_wo_version}

---

### IntegrationClaudeComplianceAccountConfig <a name="IntegrationClaudeComplianceAccountConfig" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationClaudeComplianceAccountAuthentication Authentication,
    string Name
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | Authentication configured on the Claude Compliance integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the Claude Compliance integration account. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.authentication"></a>

```csharp
public IntegrationClaudeComplianceAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

Authentication configured on the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#authentication | IntegrationClaudeComplianceAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the Claude Compliance integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_claude_compliance_account#name | IntegrationClaudeComplianceAccount#name}

---

### IntegrationClaudeComplianceAccountDataflows <a name="IntegrationClaudeComplianceAccountDataflows" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountDataflows {

};
```


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs {

};
```


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus {

};
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

---


### IntegrationClaudeComplianceAccountAuthenticationOutputReference <a name="IntegrationClaudeComplianceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth">PutClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resetClaudeComplianceIntegrationAccountBearerTokenAuth">ResetClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutClaudeComplianceIntegrationAccountBearerTokenAuth` <a name="PutClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutClaudeComplianceIntegrationAccountBearerTokenAuth(IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.putClaudeComplianceIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `ResetClaudeComplianceIntegrationAccountBearerTokenAuth` <a name="ResetClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.resetClaudeComplianceIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetClaudeComplianceIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuth">ClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuthInput">ClaudeComplianceIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ClaudeComplianceIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="ClaudeComplianceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference ClaudeComplianceIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `ClaudeComplianceIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="ClaudeComplianceIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.claudeComplianceIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth ClaudeComplianceIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth">IntegrationClaudeComplianceAccountAuthenticationClaudeComplianceIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationClaudeComplianceAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountAuthentication">IntegrationClaudeComplianceAccountAuthentication</a>

---


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.enabled">Enabled</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.enabled"></a>

```csharp
public IResolvable Enabled { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.status"></a>

```csharp
public IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference.property.internalValue"></a>

```csharp
public IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogs</a>

---


### IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsStatus</a>

---


### IntegrationClaudeComplianceAccountDataflowsOutputReference <a name="IntegrationClaudeComplianceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationClaudeComplianceAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.anthropicComplianceLogs">AnthropicComplianceLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows">IntegrationClaudeComplianceAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AnthropicComplianceLogs`<sup>Required</sup> <a name="AnthropicComplianceLogs" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.anthropicComplianceLogs"></a>

```csharp
public IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference AnthropicComplianceLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference">IntegrationClaudeComplianceAccountDataflowsAnthropicComplianceLogsOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IntegrationClaudeComplianceAccountDataflows InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationClaudeComplianceAccount.IntegrationClaudeComplianceAccountDataflows">IntegrationClaudeComplianceAccountDataflows</a>

---



