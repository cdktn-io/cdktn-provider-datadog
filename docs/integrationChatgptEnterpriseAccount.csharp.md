# `integrationChatgptEnterpriseAccount` Submodule <a name="`integrationChatgptEnterpriseAccount` Submodule" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationChatgptEnterpriseAccount <a name="IntegrationChatgptEnterpriseAccount" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account datadog_integration_chatgpt_enterprise_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccount(Construct Scope, string Id, IntegrationChatgptEnterpriseAccountConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig">IntegrationChatgptEnterpriseAccountConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig">IntegrationChatgptEnterpriseAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putAuthentication"></a>

```csharp
private void PutAuthentication(IntegrationChatgptEnterpriseAccountAuthentication Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putDataflows"></a>

```csharp
private void PutDataflows(IntegrationChatgptEnterpriseAccountDataflows Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putSettings"></a>

```csharp
private void PutSettings(IntegrationChatgptEnterpriseAccountSettings Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetDataflows"></a>

```csharp
private void ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationChatgptEnterpriseAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationChatgptEnterpriseAccount.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationChatgptEnterpriseAccount.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationChatgptEnterpriseAccount.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

IntegrationChatgptEnterpriseAccount.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a IntegrationChatgptEnterpriseAccount resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the IntegrationChatgptEnterpriseAccount to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing IntegrationChatgptEnterpriseAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#import import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationChatgptEnterpriseAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference">IntegrationChatgptEnterpriseAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference">IntegrationChatgptEnterpriseAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settingsInput">SettingsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.name">Name</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authentication"></a>

```csharp
public IntegrationChatgptEnterpriseAccountAuthenticationOutputReference Authentication { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflows"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsOutputReference Dataflows { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference">IntegrationChatgptEnterpriseAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settings"></a>

```csharp
public IntegrationChatgptEnterpriseAccountSettingsOutputReference Settings { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference">IntegrationChatgptEnterpriseAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authenticationInput"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountAuthentication AuthenticationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflowsInput"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountDataflows DataflowsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settingsInput"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountSettings SettingsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationChatgptEnterpriseAccountAuthentication <a name="IntegrationChatgptEnterpriseAccountAuthentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountAuthentication {
    IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth ChatGptEnterpriseIntegrationAccountBearerTokenAuth = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth">ChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `ChatGptEnterpriseIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="ChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth ChatGptEnterpriseIntegrationAccountBearerTokenAuth { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chat_gpt_enterprise_integration_account_bearer_token_auth IntegrationChatgptEnterpriseAccount#chat_gpt_enterprise_integration_account_bearer_token_auth}

---

### IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth <a name="IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth {
    string AuthType = null,
    string Token = null,
    string TokenWo = null,
    string TokenWoVersion = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>string</code> | ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>string</code> | ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.authType"></a>

```csharp
public string AuthType { get; set; }
```

- *Type:* string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#auth_type IntegrationChatgptEnterpriseAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**.

Create it in the [OpenAI Admin Console](https://admin.openai.com/credentials?tab=admin-keys) of your ChatGPT Enterprise workspace, not in the API Platform admin-key console. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token IntegrationChatgptEnterpriseAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```csharp
public string TokenWo { get; set; }
```

- *Type:* string

ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**.

Create it in the [OpenAI Admin Console](https://admin.openai.com/credentials?tab=admin-keys) of your ChatGPT Enterprise workspace, not in the API Platform admin-key console. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token_wo IntegrationChatgptEnterpriseAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; set; }
```

- *Type:* string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token_wo_version IntegrationChatgptEnterpriseAccount#token_wo_version}

---

### IntegrationChatgptEnterpriseAccountConfig <a name="IntegrationChatgptEnterpriseAccountConfig" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    IntegrationChatgptEnterpriseAccountAuthentication Authentication,
    string Name,
    IntegrationChatgptEnterpriseAccountSettings Settings,
    IntegrationChatgptEnterpriseAccountDataflows Dataflows = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a></code> | Authentication configured on the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.name">Name</a></code> | <code>string</code> | Human-readable name of the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a></code> | Settings configured on the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a></code> | Data Datadog collects from ChatGPT Enterprise, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.authentication"></a>

```csharp
public IntegrationChatgptEnterpriseAccountAuthentication Authentication { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

Authentication configured on the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#authentication IntegrationChatgptEnterpriseAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Human-readable name of the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#name IntegrationChatgptEnterpriseAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.settings"></a>

```csharp
public IntegrationChatgptEnterpriseAccountSettings Settings { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

Settings configured on the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#settings IntegrationChatgptEnterpriseAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dataflows"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflows Dataflows { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

Data Datadog collects from ChatGPT Enterprise, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#dataflows IntegrationChatgptEnterpriseAccount#dataflows}

---

### IntegrationChatgptEnterpriseAccountDataflows <a name="IntegrationChatgptEnterpriseAccountDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflows {
    IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole ChatgptEnterpriseAgentConsole = null,
    IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData ChatgptEnterpriseCloudCostData = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseAgentConsole">ChatgptEnterpriseAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a></code> | Activity, token consumption, credits, and estimated usage costs across ChatGPT Chat, ChatGPT Work, and Codex, shown in Agent Console with breakdowns by product, model, and user where OpenAI provides them. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseCloudCostData">ChatgptEnterpriseCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a></code> | ChatGPT Enterprise costs from the OpenAI Costs API, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). These costs are excluded from Cloud Cost Management spend-monitored billing. Reported costs are estimates, not final invoice amounts. |

---

##### `ChatgptEnterpriseAgentConsole`<sup>Optional</sup> <a name="ChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseAgentConsole"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole ChatgptEnterpriseAgentConsole { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

Activity, token consumption, credits, and estimated usage costs across ChatGPT Chat, ChatGPT Work, and Codex, shown in Agent Console with breakdowns by product, model, and user where OpenAI provides them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chatgpt_enterprise_agent_console IntegrationChatgptEnterpriseAccount#chatgpt_enterprise_agent_console}

---

##### `ChatgptEnterpriseCloudCostData`<sup>Optional</sup> <a name="ChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseCloudCostData"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData ChatgptEnterpriseCloudCostData { get; set; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

ChatGPT Enterprise costs from the OpenAI Costs API, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). These costs are excluded from Cloud Cost Management spend-monitored billing. Reported costs are estimates, not final invoice amounts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chatgpt_enterprise_cloud_cost_data IntegrationChatgptEnterpriseAccount#chatgpt_enterprise_cloud_cost_data}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole {
    bool|IResolvable Enabled
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#enabled IntegrationChatgptEnterpriseAccount#enabled}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus {

};
```


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData {
    bool|IResolvable Enabled = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#enabled IntegrationChatgptEnterpriseAccount#enabled}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus {

};
```


### IntegrationChatgptEnterpriseAccountSettings <a name="IntegrationChatgptEnterpriseAccountSettings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountSettings {
    string OpenaiOrgId
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.property.openaiOrgId">OpenaiOrgId</a></code> | <code>string</code> | OpenAI API Platform organization ID (`org-...`) that the Costs API uses for your Enterprise usage. This is not the ChatGPT workspace UUID or your Datadog organization ID. A value that does not match `^org-[A-Za-z0-9]+$` is rejected with a `422` response. |

---

##### `OpenaiOrgId`<sup>Required</sup> <a name="OpenaiOrgId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.property.openaiOrgId"></a>

```csharp
public string OpenaiOrgId { get; set; }
```

- *Type:* string

OpenAI API Platform organization ID (`org-...`) that the Costs API uses for your Enterprise usage. This is not the ChatGPT workspace UUID or your Datadog organization ID. A value that does not match `^org-[A-Za-z0-9]+$` is rejected with a `422` response.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#openai_org_id IntegrationChatgptEnterpriseAccount#openai_org_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```csharp
private void ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```csharp
private void ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```csharp
private void ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```csharp
public string AuthTypeInput { get; }
```

- *Type:* string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```csharp
public string TokenWoInput { get; }
```

- *Type:* string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```csharp
public string TokenWoVersionInput { get; }
```

- *Type:* string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```csharp
public string AuthType { get; }
```

- *Type:* string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```csharp
public string TokenWo { get; }
```

- *Type:* string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```csharp
public string TokenWoVersion { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

---


### IntegrationChatgptEnterpriseAccountAuthenticationOutputReference <a name="IntegrationChatgptEnterpriseAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountAuthenticationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.putChatGptEnterpriseIntegrationAccountBearerTokenAuth">PutChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resetChatGptEnterpriseIntegrationAccountBearerTokenAuth">ResetChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutChatGptEnterpriseIntegrationAccountBearerTokenAuth` <a name="PutChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.putChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```csharp
private void PutChatGptEnterpriseIntegrationAccountBearerTokenAuth(IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.putChatGptEnterpriseIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

---

##### `ResetChatGptEnterpriseIntegrationAccountBearerTokenAuth` <a name="ResetChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resetChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```csharp
private void ResetChatGptEnterpriseIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth">ChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuthInput">ChatGptEnterpriseIntegrationAccountBearerTokenAuthInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ChatGptEnterpriseIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="ChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```csharp
public IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference ChatGptEnterpriseIntegrationAccountBearerTokenAuth { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `ChatGptEnterpriseIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="ChatGptEnterpriseIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuthInput"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth ChatGptEnterpriseIntegrationAccountBearerTokenAuthInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountAuthentication InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.status"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resetEnabled"></a>

```csharp
private void ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.status"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference Status { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.health">Health</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.message">Message</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.health"></a>

```csharp
public string Health { get; }
```

- *Type:* string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.message"></a>

```csharp
public string Message { get; }
```

- *Type:* string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.updatedAt"></a>

```csharp
public string UpdatedAt { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.internalValue"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountDataflowsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseAgentConsole">PutChatgptEnterpriseAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseCloudCostData">PutChatgptEnterpriseCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseAgentConsole">ResetChatgptEnterpriseAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseCloudCostData">ResetChatgptEnterpriseCloudCostData</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutChatgptEnterpriseAgentConsole` <a name="PutChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseAgentConsole"></a>

```csharp
private void PutChatgptEnterpriseAgentConsole(IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseAgentConsole.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

---

##### `PutChatgptEnterpriseCloudCostData` <a name="PutChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseCloudCostData"></a>

```csharp
private void PutChatgptEnterpriseCloudCostData(IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

---

##### `ResetChatgptEnterpriseAgentConsole` <a name="ResetChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseAgentConsole"></a>

```csharp
private void ResetChatgptEnterpriseAgentConsole()
```

##### `ResetChatgptEnterpriseCloudCostData` <a name="ResetChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseCloudCostData"></a>

```csharp
private void ResetChatgptEnterpriseCloudCostData()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsole">ChatgptEnterpriseAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostData">ChatgptEnterpriseCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsoleInput">ChatgptEnterpriseAgentConsoleInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostDataInput">ChatgptEnterpriseCloudCostDataInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ChatgptEnterpriseAgentConsole`<sup>Required</sup> <a name="ChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsole"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference ChatgptEnterpriseAgentConsole { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference</a>

---

##### `ChatgptEnterpriseCloudCostData`<sup>Required</sup> <a name="ChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostData"></a>

```csharp
public IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference ChatgptEnterpriseCloudCostData { get; }
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference</a>

---

##### `ChatgptEnterpriseAgentConsoleInput`<sup>Optional</sup> <a name="ChatgptEnterpriseAgentConsoleInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsoleInput"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole ChatgptEnterpriseAgentConsoleInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

---

##### `ChatgptEnterpriseCloudCostDataInput`<sup>Optional</sup> <a name="ChatgptEnterpriseCloudCostDataInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostDataInput"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData ChatgptEnterpriseCloudCostDataInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountDataflows InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

---


### IntegrationChatgptEnterpriseAccountSettingsOutputReference <a name="IntegrationChatgptEnterpriseAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Datadog;

new IntegrationChatgptEnterpriseAccountSettingsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgIdInput">OpenaiOrgIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgId">OpenaiOrgId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `OpenaiOrgIdInput`<sup>Optional</sup> <a name="OpenaiOrgIdInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgIdInput"></a>

```csharp
public string OpenaiOrgIdInput { get; }
```

- *Type:* string

---

##### `OpenaiOrgId`<sup>Required</sup> <a name="OpenaiOrgId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgId"></a>

```csharp
public string OpenaiOrgId { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.internalValue"></a>

```csharp
public IResolvable|IntegrationChatgptEnterpriseAccountSettings InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

---



