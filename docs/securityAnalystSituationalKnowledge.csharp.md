# `securityAnalystSituationalKnowledge` Submodule <a name="`securityAnalystSituationalKnowledge` Submodule" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityAnalystSituationalKnowledge <a name="SecurityAnalystSituationalKnowledge" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge | datadog_security_analyst_situational_knowledge}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new SecurityAnalystSituationalKnowledge(Construct Scope, string Id, SecurityAnalystSituationalKnowledgeConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig">SecurityAnalystSituationalKnowledgeConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig">SecurityAnalystSituationalKnowledgeConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetApplicableDatasource">ResetApplicableDatasource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetExpirationTime">ResetExpirationTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTitle">ResetTitle</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetApplicableDatasource` <a name="ResetApplicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetApplicableDatasource"></a>

```csharp
private void ResetApplicableDatasource()
```

##### `ResetExpirationTime` <a name="ResetExpirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetExpirationTime"></a>

```csharp
private void ResetExpirationTime()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTags"></a>

```csharp
private void ResetTags()
```

##### `ResetTitle` <a name="ResetTitle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTitle"></a>

```csharp
private void ResetTitle()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

SecurityAnalystSituationalKnowledge.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

SecurityAnalystSituationalKnowledge.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

SecurityAnalystSituationalKnowledge.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

SecurityAnalystSituationalKnowledge.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the SecurityAnalystSituationalKnowledge to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing SecurityAnalystSituationalKnowledge that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the SecurityAnalystSituationalKnowledge to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.authorUuid">AuthorUuid</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.version">Version</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasourceInput">ApplicableDatasourceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.contentInput">ContentInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTimeInput">ExpirationTimeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.statusInput">StatusInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tagsInput">TagsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.titleInput">TitleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasource">ApplicableDatasource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.content">Content</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTime">ExpirationTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.status">Status</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tags">Tags</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.title">Title</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `AuthorUuid`<sup>Required</sup> <a name="AuthorUuid" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.authorUuid"></a>

```csharp
public string AuthorUuid { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.version"></a>

```csharp
public double Version { get; }
```

- *Type:* double

---

##### `ApplicableDatasourceInput`<sup>Optional</sup> <a name="ApplicableDatasourceInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasourceInput"></a>

```csharp
public string ApplicableDatasourceInput { get; }
```

- *Type:* string

---

##### `ContentInput`<sup>Optional</sup> <a name="ContentInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.contentInput"></a>

```csharp
public string ContentInput { get; }
```

- *Type:* string

---

##### `ExpirationTimeInput`<sup>Optional</sup> <a name="ExpirationTimeInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTimeInput"></a>

```csharp
public string ExpirationTimeInput { get; }
```

- *Type:* string

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.statusInput"></a>

```csharp
public string StatusInput { get; }
```

- *Type:* string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tagsInput"></a>

```csharp
public string[] TagsInput { get; }
```

- *Type:* string[]

---

##### `TitleInput`<sup>Optional</sup> <a name="TitleInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.titleInput"></a>

```csharp
public string TitleInput { get; }
```

- *Type:* string

---

##### `ApplicableDatasource`<sup>Required</sup> <a name="ApplicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasource"></a>

```csharp
public string ApplicableDatasource { get; }
```

- *Type:* string

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.content"></a>

```csharp
public string Content { get; }
```

- *Type:* string

---

##### `ExpirationTime`<sup>Required</sup> <a name="ExpirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTime"></a>

```csharp
public string ExpirationTime { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.status"></a>

```csharp
public string Status { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tags"></a>

```csharp
public string[] Tags { get; }
```

- *Type:* string[]

---

##### `Title`<sup>Required</sup> <a name="Title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.title"></a>

```csharp
public string Title { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityAnalystSituationalKnowledgeConfig <a name="SecurityAnalystSituationalKnowledgeConfig" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new SecurityAnalystSituationalKnowledgeConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string Content,
    string Status,
    string ApplicableDatasource = null,
    string ExpirationTime = null,
    string[] Tags = null,
    string Title = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.content">Content</a></code> | <code>string</code> | The note Bits Security Analyst reads. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.status">Status</a></code> | <code>string</code> | The status of an entry. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.applicableDatasource">ApplicableDatasource</a></code> | <code>string</code> | The data source the entry is about. `null` when none is set. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.expirationTime">ExpirationTime</a></code> | <code>string</code> | When the entry expires. `null` when it never expires. Must have at most millisecond precision. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.tags">Tags</a></code> | <code>string[]</code> | The tags of the entry. Empty when the entry has none. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.title">Title</a></code> | <code>string</code> | The title of the entry. `null` when the entry has none. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.content"></a>

```csharp
public string Content { get; set; }
```

- *Type:* string

The note Bits Security Analyst reads.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#content | SecurityAnalystSituationalKnowledge#content}

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.status"></a>

```csharp
public string Status { get; set; }
```

- *Type:* string

The status of an entry.

Bits Security Analyst reads `enabled` entries only. These operations only ever
return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them. An entry past its
`expiration_time` keeps its status, and Bits Security Analyst no longer reads it. Valid values are `disabled`, `enabled`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#status | SecurityAnalystSituationalKnowledge#status}

---

##### `ApplicableDatasource`<sup>Optional</sup> <a name="ApplicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.applicableDatasource"></a>

```csharp
public string ApplicableDatasource { get; set; }
```

- *Type:* string

The data source the entry is about. `null` when none is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#applicable_datasource | SecurityAnalystSituationalKnowledge#applicable_datasource}

---

##### `ExpirationTime`<sup>Optional</sup> <a name="ExpirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.expirationTime"></a>

```csharp
public string ExpirationTime { get; set; }
```

- *Type:* string

When the entry expires. `null` when it never expires. Must have at most millisecond precision.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#expiration_time | SecurityAnalystSituationalKnowledge#expiration_time}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.tags"></a>

```csharp
public string[] Tags { get; set; }
```

- *Type:* string[]

The tags of the entry. Empty when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#tags | SecurityAnalystSituationalKnowledge#tags}

---

##### `Title`<sup>Optional</sup> <a name="Title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.title"></a>

```csharp
public string Title { get; set; }
```

- *Type:* string

The title of the entry. `null` when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#title | SecurityAnalystSituationalKnowledge#title}

---



