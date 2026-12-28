# `integrationOpenaiAuditLogsAccount` Submodule <a name="`integrationOpenaiAuditLogsAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiAuditLogsAccount <a name="IntegrationOpenaiAuditLogsAccount" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account | datadog_integration_openai_audit_logs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccount(Construct Scope, string Id, IntegrationOpenaiAuditLogsAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig">IntegrationOpenaiAuditLogsAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig">IntegrationOpenaiAuditLogsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putDataflows">PutDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationOpenaiAuditLogsAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putDataflows"></a>

```csharp
private void PutDataflows(IntegrationOpenaiAuditLogsAccountDataflows Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiAuditLogsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiAuditLogsAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiAuditLogsAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiAuditLogsAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationOpenaiAuditLogsAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationOpenaiAuditLogsAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationOpenaiAuditLogsAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationOpenaiAuditLogsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiAuditLogsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference">IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.authentication"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference">IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dataflows"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationOpenaiAuditLogsAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a>

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.dataflowsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiAuditLogsAccountDataflows DataflowsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiAuditLogsAccountAuthentication <a name="IntegrationOpenaiAuditLogsAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountAuthentication {
    IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth OpenAiAuditLogsIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication.property.openAiAuditLogsIntegrationAccountBearerTokenAuth">OpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `OpenAiAuditLogsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="OpenAiAuditLogsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication.property.openAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth OpenAiAuditLogsIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#open_ai_audit_logs_integration_account_bearer_token_auth | IntegrationOpenaiAuditLogsAccount#open_ai_audit_logs_integration_account_bearer_token_auth}

---

### IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#auth_type | IntegrationOpenaiAuditLogsAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**.

An invalid, revoked, or project API key, or a key without organization owner access, is rejected with a `422` response. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token | IntegrationOpenaiAuditLogsAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

OpenAI Admin API key (prefix `sk-admin-`) created by an organization owner in the OpenAI Platform under **Organization settings > Admin keys**.

An invalid, revoked, or project API key, or a key without organization owner access, is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token_wo | IntegrationOpenaiAuditLogsAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#token_wo_version | IntegrationOpenaiAuditLogsAccount#token_wo_version}

---

### IntegrationOpenaiAuditLogsAccountConfig <a name="IntegrationOpenaiAuditLogsAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationOpenaiAuditLogsAccountAuthentication Authentication,
    IntegrationOpenaiAuditLogsAccountDataflows Dataflows,
    string Name
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a></code> | Authentication configured on the OpenAI Audit Logs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a></code> | Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the OpenAI Audit Logs integration account. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.authentication"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a>

Authentication configured on the OpenAI Audit Logs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#authentication | IntegrationOpenaiAuditLogsAccount#authentication}

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.dataflows"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountDataflows Dataflows { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a>

Data Datadog collects from OpenAI Audit Logs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#dataflows | IntegrationOpenaiAuditLogsAccount#dataflows}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the OpenAI Audit Logs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#name | IntegrationOpenaiAuditLogsAccount#name}

---

### IntegrationOpenaiAuditLogsAccountDataflows <a name="IntegrationOpenaiAuditLogsAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountDataflows {
    IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs OpenaiAuditLogs
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows.property.openaiAuditLogs">OpenaiAuditLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a></code> | Audit logs from the OpenAI API Platform, covering API key, project, service account, user, invite, and login activity, along with role assignments, groups, SSO and SCIM, IP allowlist, certificate, and rate limit changes. |

---

##### `OpenaiAuditLogs`<sup>Required</sup> <a name="OpenaiAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows.property.openaiAuditLogs"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs OpenaiAuditLogs { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a>

Audit logs from the OpenAI API Platform, covering API key, project, service account, user, invite, and login activity, along with role assignments, groups, SSO and SCIM, IP allowlist, certificate, and rate limit changes.

Use them to investigate administrative activity in [Log Management](https://docs.datadoghq.com/logs/) and build detections in [Cloud SIEM](https://docs.datadoghq.com/security/cloud_siem/). Requires audit logging to be enabled in the OpenAI organization. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#openai_audit_logs | IntegrationOpenaiAuditLogsAccount#openai_audit_logs}

---

### IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs <a name="IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_openai_audit_logs_account#enabled | IntegrationOpenaiAuditLogsAccount#enabled}

---

### IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus <a name="IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus {

};
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a>

---


### IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference <a name="IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth">PutOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resetOpenAiAuditLogsIntegrationAccountBearerTokenAuth">ResetOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenAiAuditLogsIntegrationAccountBearerTokenAuth` <a name="PutOpenAiAuditLogsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutOpenAiAuditLogsIntegrationAccountBearerTokenAuth(IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.putOpenAiAuditLogsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a>

---

##### `ResetOpenAiAuditLogsIntegrationAccountBearerTokenAuth` <a name="ResetOpenAiAuditLogsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.resetOpenAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetOpenAiAuditLogsIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.openAiAuditLogsIntegrationAccountBearerTokenAuth">OpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.openAiAuditLogsIntegrationAccountBearerTokenAuthInput">OpenAiAuditLogsIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenAiAuditLogsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="OpenAiAuditLogsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.openAiAuditLogsIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference OpenAiAuditLogsIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `OpenAiAuditLogsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="OpenAiAuditLogsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.openAiAuditLogsIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth OpenAiAuditLogsIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth">IntegrationOpenaiAuditLogsAccountAuthenticationOpenAiAuditLogsIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiAuditLogsAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountAuthentication">IntegrationOpenaiAuditLogsAccountAuthentication</a>

---


### IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference <a name="IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.status"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a>

---


### IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference <a name="IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsStatus</a>

---


### IntegrationOpenaiAuditLogsAccountDataflowsOutputReference <a name="IntegrationOpenaiAuditLogsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationOpenaiAuditLogsAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.putOpenaiAuditLogs">PutOpenaiAuditLogs</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenaiAuditLogs` <a name="PutOpenaiAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.putOpenaiAuditLogs"></a>

```csharp
private void PutOpenaiAuditLogs(IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.putOpenaiAuditLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.openaiAuditLogs">OpenaiAuditLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.openaiAuditLogsInput">OpenaiAuditLogsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenaiAuditLogs`<sup>Required</sup> <a name="OpenaiAuditLogs" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.openaiAuditLogs"></a>

```csharp
public IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference OpenaiAuditLogs { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogsOutputReference</a>

---

##### `OpenaiAuditLogsInput`<sup>Optional</sup> <a name="OpenaiAuditLogsInput" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.openaiAuditLogsInput"></a>

```csharp
public IResolvable|IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs OpenaiAuditLogsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs">IntegrationOpenaiAuditLogsAccountDataflowsOpenaiAuditLogs</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationOpenaiAuditLogsAccountDataflows InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationOpenaiAuditLogsAccount.IntegrationOpenaiAuditLogsAccountDataflows">IntegrationOpenaiAuditLogsAccountDataflows</a>

---



