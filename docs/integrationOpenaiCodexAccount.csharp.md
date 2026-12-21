# `integrationOpenaiCodexAccount` Submodule <a name="`integrationOpenaiCodexAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiCodexAccount <a name="IntegrationOpenaiCodexAccount" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account datadog_integration_openai_codex_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccount(Construct Scope, string Id, IntegrationOpenaiCodexAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig">IntegrationOpenaiCodexAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig">IntegrationOpenaiCodexAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationOpenaiCodexAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows"></a>

```csharp
private void PutDataflows(IntegrationOpenaiCodexAccountDataflows Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings"></a>

```csharp
private void PutSettings(IntegrationOpenaiCodexAccountSettings Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.resetDataflows"></a>

```csharp
private void ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiCodexAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiCodexAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiCodexAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiCodexAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiCodexAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationOpenaiCodexAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationOpenaiCodexAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationOpenaiCodexAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#import import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiCodexAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference">IntegrationOpenaiCodexAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference">IntegrationOpenaiCodexAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference">IntegrationOpenaiCodexAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settingsInput">SettingsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authentication"></a>

```csharp
public IntegrationOpenaiCodexAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference">IntegrationOpenaiCodexAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflows"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference">IntegrationOpenaiCodexAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settings"></a>

```csharp
public IntegrationOpenaiCodexAccountSettingsOutputReference Settings { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference">IntegrationOpenaiCodexAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.dataflowsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountDataflows DataflowsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.settingsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountSettings SettingsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiCodexAccountAuthentication <a name="IntegrationOpenaiCodexAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountAuthentication {
    IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth OpenAiCodexIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.property.openAiCodexIntegrationAccountBearerTokenAuth">OpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `OpenAiCodexIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="OpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication.property.openAiCodexIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth OpenAiCodexIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#open_ai_codex_integration_account_bearer_token_auth IntegrationOpenaiCodexAccount#open_ai_codex_integration_account_bearer_token_auth}

---

### IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#auth_type IntegrationOpenaiCodexAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token IntegrationOpenaiCodexAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

Workspace-scoped OpenAI Admin key with the `codex.enterprise.analytics.read` scope. To collect turn metrics, also grant `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` to the same key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo IntegrationOpenaiCodexAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#token_wo_version IntegrationOpenaiCodexAccount#token_wo_version}

---

### IntegrationOpenaiCodexAccountConfig <a name="IntegrationOpenaiCodexAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationOpenaiCodexAccountAuthentication Authentication,
    string Name,
    IntegrationOpenaiCodexAccountSettings Settings,
    IntegrationOpenaiCodexAccountDataflows Dataflows = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | Authentication configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | Settings configured on the OpenAI Codex integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | Data Datadog collects from OpenAI Codex, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.authentication"></a>

```csharp
public IntegrationOpenaiCodexAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

Authentication configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#authentication IntegrationOpenaiCodexAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#name IntegrationOpenaiCodexAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.settings"></a>

```csharp
public IntegrationOpenaiCodexAccountSettings Settings { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

Settings configured on the OpenAI Codex integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#settings IntegrationOpenaiCodexAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountConfig.property.dataflows"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflows Dataflows { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

Data Datadog collects from OpenAI Codex, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#dataflows IntegrationOpenaiCodexAccount#dataflows}

---

### IntegrationOpenaiCodexAccountDataflows <a name="IntegrationOpenaiCodexAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflows {
    IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora OpenaiCodexDora = null,
    IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics OpenaiCodexTurnMetrics = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexDora">OpenaiCodexDora</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexTurnMetrics">OpenaiCodexTurnMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts. |

---

##### `OpenaiCodexDora`<sup>Optional</sup> <a name="OpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexDora"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora OpenaiCodexDora { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

A daily per-engineer engagement signal that [AI Impact](https://docs.datadoghq.com/delivery_performance/ai_impact/) uses to attribute AI-assisted pull requests.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_dora IntegrationOpenaiCodexAccount#openai_codex_dora}

---

##### `OpenaiCodexTurnMetrics`<sup>Optional</sup> <a name="OpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows.property.openaiCodexTurnMetrics"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics OpenaiCodexTurnMetrics { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

Hourly turn-level metrics from the OpenAI Compliance Logs Platform, including turn and session identity, Work Insights classification, token usage, credits, estimated cost, duration, and activity for skills, plugins, and artifacts.

Turn cost is a provider estimate and can differ from invoiced charges. Requires the `chatgpt.enterprise.compliance_logs_platform.workspace_analytics.read` scope on the key in `authentication`. Without this scope, the dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#openai_codex_turn_metrics IntegrationOpenaiCodexAccount#openai_codex_turn_metrics}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus {

};
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics {

};
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus {

};
```


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#enabled IntegrationOpenaiCodexAccount#enabled}

---

### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus {

};
```


### IntegrationOpenaiCodexAccountSettings <a name="IntegrationOpenaiCodexAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountSettings {
    string CodexWorkspaceId
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.property.codexWorkspaceId">CodexWorkspaceId</a></code> | <code>string</code> | ID of the Codex workspace to collect data from. |

---

##### `CodexWorkspaceId`<sup>Required</sup> <a name="CodexWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings.property.codexWorkspaceId"></a>

```csharp
public string CodexWorkspaceId { get; set; }
```

- *Type:* string

ID of the Codex workspace to collect data from.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_codex_account#codex_workspace_id IntegrationOpenaiCodexAccount#codex_workspace_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiCodexAccountAuthenticationOutputReference <a name="IntegrationOpenaiCodexAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth">PutOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resetOpenAiCodexIntegrationAccountBearerTokenAuth">ResetOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenAiCodexIntegrationAccountBearerTokenAuth` <a name="PutOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutOpenAiCodexIntegrationAccountBearerTokenAuth(IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.putOpenAiCodexIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---

##### `ResetOpenAiCodexIntegrationAccountBearerTokenAuth` <a name="ResetOpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.resetOpenAiCodexIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetOpenAiCodexIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuth">OpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuthInput">OpenAiCodexIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenAiCodexIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="OpenAiCodexIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference OpenAiCodexIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `OpenAiCodexIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="OpenAiCodexIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.openAiCodexIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth OpenAiCodexIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth">IntegrationOpenaiCodexAccountAuthenticationOpenAiCodexIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountAuthentication">IntegrationOpenaiCodexAccountAuthentication</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.enabled">Enabled</a></code> | <code>Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.enabled"></a>

```csharp
public IResolvable Enabled { get; }
```

- *Type:* Io.Cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetrics</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---


### IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsStatus</a>

---


### IntegrationOpenaiCodexAccountDataflowsOutputReference <a name="IntegrationOpenaiCodexAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora">PutOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics">PutOpenaiCodexTurnMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexDora">ResetOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexTurnMetrics">ResetOpenaiCodexTurnMetrics</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenaiCodexDora` <a name="PutOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora"></a>

```csharp
private void PutOpenaiCodexDora(IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexDora.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---

##### `PutOpenaiCodexTurnMetrics` <a name="PutOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics"></a>

```csharp
private void PutOpenaiCodexTurnMetrics(IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.putOpenaiCodexTurnMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---

##### `ResetOpenaiCodexDora` <a name="ResetOpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexDora"></a>

```csharp
private void ResetOpenaiCodexDora()
```

##### `ResetOpenaiCodexTurnMetrics` <a name="ResetOpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.resetOpenaiCodexTurnMetrics"></a>

```csharp
private void ResetOpenaiCodexTurnMetrics()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDora">OpenaiCodexDora</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexMetrics">OpenaiCodexMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetrics">OpenaiCodexTurnMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDoraInput">OpenaiCodexDoraInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetricsInput">OpenaiCodexTurnMetricsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenaiCodexDora`<sup>Required</sup> <a name="OpenaiCodexDora" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDora"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference OpenaiCodexDora { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDoraOutputReference</a>

---

##### `OpenaiCodexMetrics`<sup>Required</sup> <a name="OpenaiCodexMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexMetrics"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference OpenaiCodexMetrics { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexMetricsOutputReference</a>

---

##### `OpenaiCodexTurnMetrics`<sup>Required</sup> <a name="OpenaiCodexTurnMetrics" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetrics"></a>

```csharp
public IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference OpenaiCodexTurnMetrics { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetricsOutputReference</a>

---

##### `OpenaiCodexDoraInput`<sup>Optional</sup> <a name="OpenaiCodexDoraInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexDoraInput"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora OpenaiCodexDoraInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexDora</a>

---

##### `OpenaiCodexTurnMetricsInput`<sup>Optional</sup> <a name="OpenaiCodexTurnMetricsInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.openaiCodexTurnMetricsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics OpenaiCodexTurnMetricsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics">IntegrationOpenaiCodexAccountDataflowsOpenaiCodexTurnMetrics</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountDataflows InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountDataflows">IntegrationOpenaiCodexAccountDataflows</a>

---


### IntegrationOpenaiCodexAccountSettingsOutputReference <a name="IntegrationOpenaiCodexAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiCodexAccountSettingsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceIdInput">CodexWorkspaceIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceId">CodexWorkspaceId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CodexWorkspaceIdInput`<sup>Optional</sup> <a name="CodexWorkspaceIdInput" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceIdInput"></a>

```csharp
public string CodexWorkspaceIdInput { get; }
```

- *Type:* string

---

##### `CodexWorkspaceId`<sup>Required</sup> <a name="CodexWorkspaceId" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.codexWorkspaceId"></a>

```csharp
public string CodexWorkspaceId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettingsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiCodexAccountSettings InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiCodexAccount.IntegrationOpenaiCodexAccountSettings">IntegrationOpenaiCodexAccountSettings</a>

---



