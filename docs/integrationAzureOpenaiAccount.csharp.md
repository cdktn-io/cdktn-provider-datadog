# `integrationAzureOpenaiAccount` Submodule <a name="`integrationAzureOpenaiAccount` Submodule" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationAzureOpenaiAccount <a name="IntegrationAzureOpenaiAccount" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account | datadog_integration_azure_openai_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAzureOpenaiAccount(Construct Scope, string Id, IntegrationAzureOpenaiAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig">IntegrationAzureOpenaiAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig">IntegrationAzureOpenaiAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings">PutSettings</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationAzureOpenaiAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings"></a>

```csharp
private void PutSettings(IntegrationAzureOpenaiAccountSettings Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationAzureOpenaiAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationAzureOpenaiAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationAzureOpenaiAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationAzureOpenaiAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationAzureOpenaiAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationAzureOpenaiAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationAzureOpenaiAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationAzureOpenaiAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationAzureOpenaiAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference">IntegrationAzureOpenaiAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference">IntegrationAzureOpenaiAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settingsInput">SettingsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authentication"></a>

```csharp
public IntegrationAzureOpenaiAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference">IntegrationAzureOpenaiAccountAuthenticationOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settings"></a>

```csharp
public IntegrationAzureOpenaiAccountSettingsOutputReference Settings { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference">IntegrationAzureOpenaiAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationAzureOpenaiAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.settingsInput"></a>

```csharp
public IResolvable|IntegrationAzureOpenaiAccountSettings SettingsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationAzureOpenaiAccountAuthentication <a name="IntegrationAzureOpenaiAccountAuthentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAzureOpenaiAccountAuthentication {
    IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth AzureOpenAiIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.property.azureOpenAiIntegrationAccountBearerTokenAuth">AzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `AzureOpenAiIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="AzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication.property.azureOpenAiIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth AzureOpenAiIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#azure_open_ai_integration_account_bearer_token_auth | IntegrationAzureOpenaiAccount#azure_open_ai_integration_account_bearer_token_auth}

---

### IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth <a name="IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#auth_type | IntegrationAzureOpenaiAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.

Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token | IntegrationAzureOpenaiAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

Key 1 or Key 2 of the Azure OpenAI resource, found in the Azure portal under **Resource Management > Keys and Endpoint**.

This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo | IntegrationAzureOpenaiAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#token_wo_version | IntegrationAzureOpenaiAccount#token_wo_version}

---

### IntegrationAzureOpenaiAccountConfig <a name="IntegrationAzureOpenaiAccountConfig" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAzureOpenaiAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationAzureOpenaiAccountAuthentication Authentication,
    string Name,
    IntegrationAzureOpenaiAccountSettings Settings
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | Authentication configured on the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the Azure OpenAI integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | Settings configured on the Azure OpenAI integration account. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.authentication"></a>

```csharp
public IntegrationAzureOpenaiAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

Authentication configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#authentication | IntegrationAzureOpenaiAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#name | IntegrationAzureOpenaiAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountConfig.property.settings"></a>

```csharp
public IntegrationAzureOpenaiAccountSettings Settings { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

Settings configured on the Azure OpenAI integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#settings | IntegrationAzureOpenaiAccount#settings}

---

### IntegrationAzureOpenaiAccountSettings <a name="IntegrationAzureOpenaiAccountSettings" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAzureOpenaiAccountSettings {
    string DeploymentId,
    string ModelVersion,
    string ResourceId
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.deploymentId">DeploymentId</a></code> | <code>string</code> | Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.modelVersion">ModelVersion</a></code> | <code>string</code> | Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.resourceId">ResourceId</a></code> | <code>string</code> | Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`. |

---

##### `DeploymentId`<sup>Required</sup> <a name="DeploymentId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.deploymentId"></a>

```csharp
public string DeploymentId { get; set; }
```

- *Type:* string

Name of the Azure OpenAI model deployment that Datadog calls for evaluations. The deployed model must support structured output.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#deployment_id | IntegrationAzureOpenaiAccount#deployment_id}

---

##### `ModelVersion`<sup>Required</sup> <a name="ModelVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.modelVersion"></a>

```csharp
public string ModelVersion { get; set; }
```

- *Type:* string

Azure OpenAI API version used, as in the `api-version` query parameter of the deployment's Target URI.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#model_version | IntegrationAzureOpenaiAccount#model_version}

---

##### `ResourceId`<sup>Required</sup> <a name="ResourceId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings.property.resourceId"></a>

```csharp
public string ResourceId { get; set; }
```

- *Type:* string

Name of the Azure OpenAI resource, as in `https://<resource-name>.openai.azure.com`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_azure_openai_account#resource_id | IntegrationAzureOpenaiAccount#resource_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

---


### IntegrationAzureOpenaiAccountAuthenticationOutputReference <a name="IntegrationAzureOpenaiAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAzureOpenaiAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth">PutAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resetAzureOpenAiIntegrationAccountBearerTokenAuth">ResetAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAzureOpenAiIntegrationAccountBearerTokenAuth` <a name="PutAzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutAzureOpenAiIntegrationAccountBearerTokenAuth(IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.putAzureOpenAiIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

---

##### `ResetAzureOpenAiIntegrationAccountBearerTokenAuth` <a name="ResetAzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.resetAzureOpenAiIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetAzureOpenAiIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuth">AzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuthInput">AzureOpenAiIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AzureOpenAiIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="AzureOpenAiIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference AzureOpenAiIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `AzureOpenAiIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="AzureOpenAiIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.azureOpenAiIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth AzureOpenAiIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth">IntegrationAzureOpenaiAccountAuthenticationAzureOpenAiIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationAzureOpenaiAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountAuthentication">IntegrationAzureOpenaiAccountAuthentication</a>

---


### IntegrationAzureOpenaiAccountSettingsOutputReference <a name="IntegrationAzureOpenaiAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationAzureOpenaiAccountSettingsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentIdInput">DeploymentIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersionInput">ModelVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceIdInput">ResourceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentId">DeploymentId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersion">ModelVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceId">ResourceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `DeploymentIdInput`<sup>Optional</sup> <a name="DeploymentIdInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentIdInput"></a>

```csharp
public string DeploymentIdInput { get; }
```

- *Type:* string

---

##### `ModelVersionInput`<sup>Optional</sup> <a name="ModelVersionInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersionInput"></a>

```csharp
public string ModelVersionInput { get; }
```

- *Type:* string

---

##### `ResourceIdInput`<sup>Optional</sup> <a name="ResourceIdInput" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceIdInput"></a>

```csharp
public string ResourceIdInput { get; }
```

- *Type:* string

---

##### `DeploymentId`<sup>Required</sup> <a name="DeploymentId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.deploymentId"></a>

```csharp
public string DeploymentId { get; }
```

- *Type:* string

---

##### `ModelVersion`<sup>Required</sup> <a name="ModelVersion" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.modelVersion"></a>

```csharp
public string ModelVersion { get; }
```

- *Type:* string

---

##### `ResourceId`<sup>Required</sup> <a name="ResourceId" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.resourceId"></a>

```csharp
public string ResourceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettingsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationAzureOpenaiAccountSettings InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationAzureOpenaiAccount.IntegrationAzureOpenaiAccountSettings">IntegrationAzureOpenaiAccountSettings</a>

---



