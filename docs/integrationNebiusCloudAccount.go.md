# `integrationNebiusCloudAccount` Submodule <a name="`integrationNebiusCloudAccount` Submodule" id="@cdktn/provider-datadog.integrationNebiusCloudAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationNebiusCloudAccount <a name="IntegrationNebiusCloudAccount" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account datadog_integration_nebius_cloud_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccount(scope Construct, id *string, config IntegrationNebiusCloudAccountConfig) IntegrationNebiusCloudAccount
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig">IntegrationNebiusCloudAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig">IntegrationNebiusCloudAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication"></a>

```go
func PutAuthentication(value IntegrationNebiusCloudAccountAuthentication)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows"></a>

```go
func PutDataflows(value IntegrationNebiusCloudAccountDataflows)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings"></a>

```go
func PutSettings(value IntegrationNebiusCloudAccountSettings)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.resetDataflows"></a>

```go
func ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationNebiusCloudAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.IntegrationNebiusCloudAccount_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.IntegrationNebiusCloudAccount_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.IntegrationNebiusCloudAccount_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.IntegrationNebiusCloudAccount_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a IntegrationNebiusCloudAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the IntegrationNebiusCloudAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing IntegrationNebiusCloudAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationNebiusCloudAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference">IntegrationNebiusCloudAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference">IntegrationNebiusCloudAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference">IntegrationNebiusCloudAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settingsInput">SettingsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authentication"></a>

```go
func Authentication() IntegrationNebiusCloudAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference">IntegrationNebiusCloudAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflows"></a>

```go
func Dataflows() IntegrationNebiusCloudAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference">IntegrationNebiusCloudAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settings"></a>

```go
func Settings() IntegrationNebiusCloudAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference">IntegrationNebiusCloudAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.authenticationInput"></a>

```go
func AuthenticationInput() interface{}
```

- *Type:* interface{}

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.dataflowsInput"></a>

```go
func DataflowsInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.settingsInput"></a>

```go
func SettingsInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccount.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationNebiusCloudAccountAuthentication <a name="IntegrationNebiusCloudAccountAuthentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountAuthentication {
	NebiusCloudIntegrationAccountServiceAccountAuth: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.property.nebiusCloudIntegrationAccountServiceAccountAuth">NebiusCloudIntegrationAccountServiceAccountAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | The service-account key pair authentication method configured on the account. |

---

##### `NebiusCloudIntegrationAccountServiceAccountAuth`<sup>Optional</sup> <a name="NebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication.property.nebiusCloudIntegrationAccountServiceAccountAuth"></a>

```go
NebiusCloudIntegrationAccountServiceAccountAuth IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

The service-account key pair authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_integration_account_service_account_auth IntegrationNebiusCloudAccount#nebius_cloud_integration_account_service_account_auth}

---

### IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth <a name="IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth {
	ServiceAccountId: *string,
	AuthType: *string,
	PrivateKey: *string,
	PrivateKeyWo: *string,
	PrivateKeyWoVersion: *string,
	PublicKeyId: *string,
	StaticApiKey: *string,
	StaticApiKeyWo: *string,
	StaticApiKeyWoVersion: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.serviceAccountId">ServiceAccountId</a></code> | <code>*string</code> | ID of the Nebius service account the account authenticates as. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.authType">AuthType</a></code> | <code>*string</code> | The authentication method type. Valid values are `nebius_service_account`. Defaults to `"nebius_service_account"`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKey">PrivateKey</a></code> | <code>*string</code> | The private key of the authorized key pair, in PEM format. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWo">PrivateKeyWo</a></code> | <code>*string</code> | The private key of the authorized key pair, in PEM format. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWoVersion">PrivateKeyWoVersion</a></code> | <code>*string</code> | Version trigger for private_key_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.publicKeyId">PublicKeyId</a></code> | <code>*string</code> | ID of the public key half of the authorized key pair. Omitted when unset. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKey">StaticApiKey</a></code> | <code>*string</code> | Nebius static API key with the OBSERVABILITY scope, used to query logs. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWo">StaticApiKeyWo</a></code> | <code>*string</code> | Nebius static API key with the OBSERVABILITY scope, used to query logs. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWoVersion">StaticApiKeyWoVersion</a></code> | <code>*string</code> | Version trigger for static_api_key_wo rotation. String length must be at least 1. |

---

##### `ServiceAccountId`<sup>Required</sup> <a name="ServiceAccountId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.serviceAccountId"></a>

```go
ServiceAccountId *string
```

- *Type:* *string

ID of the Nebius service account the account authenticates as.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#service_account_id IntegrationNebiusCloudAccount#service_account_id}

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.authType"></a>

```go
AuthType *string
```

- *Type:* *string

The authentication method type. Valid values are `nebius_service_account`. Defaults to `"nebius_service_account"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#auth_type IntegrationNebiusCloudAccount#auth_type}

---

##### `PrivateKey`<sup>Optional</sup> <a name="PrivateKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKey"></a>

```go
PrivateKey *string
```

- *Type:* *string

The private key of the authorized key pair, in PEM format.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `private_key_wo`. Prefer `private_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key IntegrationNebiusCloudAccount#private_key}

---

##### `PrivateKeyWo`<sup>Optional</sup> <a name="PrivateKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWo"></a>

```go
PrivateKeyWo *string
```

- *Type:* *string

The private key of the authorized key pair, in PEM format.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo IntegrationNebiusCloudAccount#private_key_wo}

---

##### `PrivateKeyWoVersion`<sup>Optional</sup> <a name="PrivateKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.privateKeyWoVersion"></a>

```go
PrivateKeyWoVersion *string
```

- *Type:* *string

Version trigger for private_key_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#private_key_wo_version IntegrationNebiusCloudAccount#private_key_wo_version}

---

##### `PublicKeyId`<sup>Optional</sup> <a name="PublicKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.publicKeyId"></a>

```go
PublicKeyId *string
```

- *Type:* *string

ID of the public key half of the authorized key pair. Omitted when unset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#public_key_id IntegrationNebiusCloudAccount#public_key_id}

---

##### `StaticApiKey`<sup>Optional</sup> <a name="StaticApiKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKey"></a>

```go
StaticApiKey *string
```

- *Type:* *string

Nebius static API key with the OBSERVABILITY scope, used to query logs.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. Conflicts with `static_api_key_wo`. Prefer `static_api_key_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key IntegrationNebiusCloudAccount#static_api_key}

---

##### `StaticApiKeyWo`<sup>Optional</sup> <a name="StaticApiKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWo"></a>

```go
StaticApiKeyWo *string
```

- *Type:* *string

Nebius static API key with the OBSERVABILITY scope, used to query logs.

Required when log, resource, or service-quota collection is enabled; a request that enables one of them without it is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo IntegrationNebiusCloudAccount#static_api_key_wo}

---

##### `StaticApiKeyWoVersion`<sup>Optional</sup> <a name="StaticApiKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth.property.staticApiKeyWoVersion"></a>

```go
StaticApiKeyWoVersion *string
```

- *Type:* *string

Version trigger for static_api_key_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#static_api_key_wo_version IntegrationNebiusCloudAccount#static_api_key_wo_version}

---

### IntegrationNebiusCloudAccountConfig <a name="IntegrationNebiusCloudAccountConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Authentication: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication,
	Name: *string,
	Settings: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings,
	Dataflows: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a></code> | Authentication configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.name">Name</a></code> | <code>*string</code> | Human-readable name of the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a></code> | Settings configured on the Nebius Cloud integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a></code> | Data Datadog collects from Nebius Cloud, keyed by dataflow id. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.authentication"></a>

```go
Authentication IntegrationNebiusCloudAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthentication">IntegrationNebiusCloudAccountAuthentication</a>

Authentication configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#authentication IntegrationNebiusCloudAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Human-readable name of the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#name IntegrationNebiusCloudAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.settings"></a>

```go
Settings IntegrationNebiusCloudAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings">IntegrationNebiusCloudAccountSettings</a>

Settings configured on the Nebius Cloud integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountConfig.property.dataflows"></a>

```go
Dataflows IntegrationNebiusCloudAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows">IntegrationNebiusCloudAccountDataflows</a>

Data Datadog collects from Nebius Cloud, keyed by dataflow id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#dataflows IntegrationNebiusCloudAccount#dataflows}

---

### IntegrationNebiusCloudAccountDataflows <a name="IntegrationNebiusCloudAccountDataflows" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountDataflows {
	NebiusCloudCostCollection: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection,
	NebiusCloudLogs: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs,
	NebiusCloudResources: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources,
	NebiusCloudServiceQuotaCollection: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudCostCollection">NebiusCloudCostCollection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a></code> | Cloud cost data read from a Nebius Object Storage bucket export and used by [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires a bucket holding your cost export and a Nebius access key pair that can read it; without both this dataflow collects no data. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudLogs">NebiusCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a></code> | Logs from your Nebius tenant: Kubernetes control plane and audit logs, tenant-level audit events, compute serial console logs, cloud apps and AI inference logs, PostgreSQL logs, and MLflow logs, collected from the services named in `settings.enabled_services`. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudResources">NebiusCloudResources</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a></code> | Metadata about resources in your Nebius tenant, such as compute instances and Kubernetes clusters. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudServiceQuotaCollection">NebiusCloudServiceQuotaCollection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a></code> | Usage metrics tracked against your Nebius service quotas, such as `nebius_cloud.servicequota.percentage_used` and `nebius_cloud.servicequota.limit`. |

---

##### `NebiusCloudCostCollection`<sup>Optional</sup> <a name="NebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudCostCollection"></a>

```go
NebiusCloudCostCollection IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

Cloud cost data read from a Nebius Object Storage bucket export and used by [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires a bucket holding your cost export and a Nebius access key pair that can read it; without both this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_cost_collection IntegrationNebiusCloudAccount#nebius_cloud_cost_collection}

---

##### `NebiusCloudLogs`<sup>Optional</sup> <a name="NebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudLogs"></a>

```go
NebiusCloudLogs IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

Logs from your Nebius tenant: Kubernetes control plane and audit logs, tenant-level audit events, compute serial console logs, cloud apps and AI inference logs, PostgreSQL logs, and MLflow logs, collected from the services named in `settings.enabled_services`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_logs IntegrationNebiusCloudAccount#nebius_cloud_logs}

---

##### `NebiusCloudResources`<sup>Optional</sup> <a name="NebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudResources"></a>

```go
NebiusCloudResources IntegrationNebiusCloudAccountDataflowsNebiusCloudResources
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

Metadata about resources in your Nebius tenant, such as compute instances and Kubernetes clusters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_resources IntegrationNebiusCloudAccount#nebius_cloud_resources}

---

##### `NebiusCloudServiceQuotaCollection`<sup>Optional</sup> <a name="NebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflows.property.nebiusCloudServiceQuotaCollection"></a>

```go
NebiusCloudServiceQuotaCollection IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

Usage metrics tracked against your Nebius service quotas, such as `nebius_cloud.servicequota.percentage_used` and `nebius_cloud.servicequota.limit`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#nebius_cloud_service_quota_collection IntegrationNebiusCloudAccount#nebius_cloud_service_quota_collection}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection {
	Enabled: interface{},
	Settings: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects this data. Absent when the dataflow has never been configured. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a></code> | Settings of the Cloud Cost Management dataflow. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects this data. Absent when the dataflow has never been configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

##### `Settings`<sup>Optional</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection.property.settings"></a>

```go
Settings IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

Settings of the Cloud Cost Management dataflow.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings {
	AccessKeyId: *string,
	AccessKeySecret: *string,
	AccessKeySecretWo: *string,
	AccessKeySecretWoVersion: *string,
	BucketName: *string,
	BucketPrefixPath: *string,
	BucketRegion: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeyId">AccessKeyId</a></code> | <code>*string</code> | ID of the Nebius Object Storage access key used to read the cost export bucket. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecret">AccessKeySecret</a></code> | <code>*string</code> | Secret access key for the access key ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWo">AccessKeySecretWo</a></code> | <code>*string</code> | Secret access key for the access key ID. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWoVersion">AccessKeySecretWoVersion</a></code> | <code>*string</code> | Version trigger for access_key_secret_wo rotation. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketName">BucketName</a></code> | <code>*string</code> | Name of the Nebius Object Storage bucket holding the cost export. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketPrefixPath">BucketPrefixPath</a></code> | <code>*string</code> | Prefix path within the bucket that locates the cost export. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketRegion">BucketRegion</a></code> | <code>*string</code> | Region of the Nebius Object Storage bucket, such as `eu-north1`. |

---

##### `AccessKeyId`<sup>Optional</sup> <a name="AccessKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeyId"></a>

```go
AccessKeyId *string
```

- *Type:* *string

ID of the Nebius Object Storage access key used to read the cost export bucket.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_id IntegrationNebiusCloudAccount#access_key_id}

---

##### `AccessKeySecret`<sup>Optional</sup> <a name="AccessKeySecret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecret"></a>

```go
AccessKeySecret *string
```

- *Type:* *string

Secret access key for the access key ID.

Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. Conflicts with `access_key_secret_wo`. Prefer `access_key_secret_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret IntegrationNebiusCloudAccount#access_key_secret}

---

##### `AccessKeySecretWo`<sup>Optional</sup> <a name="AccessKeySecretWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWo"></a>

```go
AccessKeySecretWo *string
```

- *Type:* *string

Secret access key for the access key ID.

Required when this dataflow is enabled. Omit it on update to keep the stored one; an empty string is rejected with a `422` response. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo IntegrationNebiusCloudAccount#access_key_secret_wo}

---

##### `AccessKeySecretWoVersion`<sup>Optional</sup> <a name="AccessKeySecretWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.accessKeySecretWoVersion"></a>

```go
AccessKeySecretWoVersion *string
```

- *Type:* *string

Version trigger for access_key_secret_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#access_key_secret_wo_version IntegrationNebiusCloudAccount#access_key_secret_wo_version}

---

##### `BucketName`<sup>Optional</sup> <a name="BucketName" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketName"></a>

```go
BucketName *string
```

- *Type:* *string

Name of the Nebius Object Storage bucket holding the cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_name IntegrationNebiusCloudAccount#bucket_name}

---

##### `BucketPrefixPath`<sup>Optional</sup> <a name="BucketPrefixPath" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketPrefixPath"></a>

```go
BucketPrefixPath *string
```

- *Type:* *string

Prefix path within the bucket that locates the cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_prefix_path IntegrationNebiusCloudAccount#bucket_prefix_path}

---

##### `BucketRegion`<sup>Optional</sup> <a name="BucketRegion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings.property.bucketRegion"></a>

```go
BucketRegion *string
```

- *Type:* *string

Region of the Nebius Object Storage bucket, such as `eu-north1`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#bucket_region IntegrationNebiusCloudAccount#bucket_region}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs {
	Enabled: interface{},
	Settings: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects logs. Absent when no service is enabled. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a></code> | Settings of the logs dataflow. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects logs. Absent when no service is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

##### `Settings`<sup>Optional</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs.property.settings"></a>

```go
Settings IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

Settings of the logs dataflow.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#settings IntegrationNebiusCloudAccount#settings}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings {
	EnabledServices: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.property.enabledServices">EnabledServices</a></code> | <code>*[]*string</code> | Nebius log integrations collected, such as `nebius-cloud-compute` and `default`. Absent when no service is enabled. |

---

##### `EnabledServices`<sup>Optional</sup> <a name="EnabledServices" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings.property.enabledServices"></a>

```go
EnabledServices *[]*string
```

- *Type:* *[]*string

Nebius log integrations collected, such as `nebius-cloud-compute` and `default`. Absent when no service is enabled.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled_services IntegrationNebiusCloudAccount#enabled_services}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudResources <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources {
	Enabled: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects this data.

Absent when the dataflow has never been configured, in which case collection runs when `authentication.public_key_id` is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

### IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection {
	Enabled: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects this data. Absent when the dataflow has never been configured. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects this data. Absent when the dataflow has never been configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#enabled IntegrationNebiusCloudAccount#enabled}

---

### IntegrationNebiusCloudAccountSettings <a name="IntegrationNebiusCloudAccountSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountSettings {
	TenantId: *string,
	AccountTags: *[]*string,
	MetricsConfig: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.tenantId">TenantId</a></code> | <code>*string</code> | ID of the Nebius tenant being monitored. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.accountTags">AccountTags</a></code> | <code>*[]*string</code> | Tags applied to all data collected from this Nebius Cloud account. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.metricsConfig">MetricsConfig</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a></code> | Metric collection settings configured on the Nebius Cloud integration account. Absent or empty when no filters are configured. |

---

##### `TenantId`<sup>Required</sup> <a name="TenantId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.tenantId"></a>

```go
TenantId *string
```

- *Type:* *string

ID of the Nebius tenant being monitored.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#tenant_id IntegrationNebiusCloudAccount#tenant_id}

---

##### `AccountTags`<sup>Optional</sup> <a name="AccountTags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.accountTags"></a>

```go
AccountTags *[]*string
```

- *Type:* *[]*string

Tags applied to all data collected from this Nebius Cloud account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#account_tags IntegrationNebiusCloudAccount#account_tags}

---

##### `MetricsConfig`<sup>Optional</sup> <a name="MetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettings.property.metricsConfig"></a>

```go
MetricsConfig IntegrationNebiusCloudAccountSettingsMetricsConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

Metric collection settings configured on the Nebius Cloud integration account. Absent or empty when no filters are configured.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#metrics_config IntegrationNebiusCloudAccount#metrics_config}

---

### IntegrationNebiusCloudAccountSettingsMetricsConfig <a name="IntegrationNebiusCloudAccountSettingsMetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

&integrationnebiuscloudaccount.IntegrationNebiusCloudAccountSettingsMetricsConfig {
	ClusterFilters: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.property.clusterFilters">ClusterFilters</a></code> | <code>*[]*string</code> | Tag-filter rules limiting metric collection to matching Kubernetes clusters. |

---

##### `ClusterFilters`<sup>Optional</sup> <a name="ClusterFilters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig.property.clusterFilters"></a>

```go
ClusterFilters *[]*string
```

- *Type:* *[]*string

Tag-filter rules limiting metric collection to matching Kubernetes clusters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_nebius_cloud_account#cluster_filters IntegrationNebiusCloudAccount#cluster_filters}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference <a name="IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKey">ResetPrivateKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWo">ResetPrivateKeyWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWoVersion">ResetPrivateKeyWoVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPublicKeyId">ResetPublicKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKey">ResetStaticApiKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWo">ResetStaticApiKeyWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWoVersion">ResetStaticApiKeyWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetAuthType"></a>

```go
func ResetAuthType()
```

##### `ResetPrivateKey` <a name="ResetPrivateKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKey"></a>

```go
func ResetPrivateKey()
```

##### `ResetPrivateKeyWo` <a name="ResetPrivateKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWo"></a>

```go
func ResetPrivateKeyWo()
```

##### `ResetPrivateKeyWoVersion` <a name="ResetPrivateKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPrivateKeyWoVersion"></a>

```go
func ResetPrivateKeyWoVersion()
```

##### `ResetPublicKeyId` <a name="ResetPublicKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetPublicKeyId"></a>

```go
func ResetPublicKeyId()
```

##### `ResetStaticApiKey` <a name="ResetStaticApiKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKey"></a>

```go
func ResetStaticApiKey()
```

##### `ResetStaticApiKeyWo` <a name="ResetStaticApiKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWo"></a>

```go
func ResetStaticApiKeyWo()
```

##### `ResetStaticApiKeyWoVersion` <a name="ResetStaticApiKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.resetStaticApiKeyWoVersion"></a>

```go
func ResetStaticApiKeyWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyInput">PrivateKeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoInput">PrivateKeyWoInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersionInput">PrivateKeyWoVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyIdInput">PublicKeyIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountIdInput">ServiceAccountIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyInput">StaticApiKeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoInput">StaticApiKeyWoInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersionInput">StaticApiKeyWoVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authType">AuthType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKey">PrivateKey</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWo">PrivateKeyWo</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersion">PrivateKeyWoVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyId">PublicKeyId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountId">ServiceAccountId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKey">StaticApiKey</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWo">StaticApiKeyWo</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersion">StaticApiKeyWoVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authTypeInput"></a>

```go
func AuthTypeInput() *string
```

- *Type:* *string

---

##### `PrivateKeyInput`<sup>Optional</sup> <a name="PrivateKeyInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyInput"></a>

```go
func PrivateKeyInput() *string
```

- *Type:* *string

---

##### `PrivateKeyWoInput`<sup>Optional</sup> <a name="PrivateKeyWoInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoInput"></a>

```go
func PrivateKeyWoInput() *string
```

- *Type:* *string

---

##### `PrivateKeyWoVersionInput`<sup>Optional</sup> <a name="PrivateKeyWoVersionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersionInput"></a>

```go
func PrivateKeyWoVersionInput() *string
```

- *Type:* *string

---

##### `PublicKeyIdInput`<sup>Optional</sup> <a name="PublicKeyIdInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyIdInput"></a>

```go
func PublicKeyIdInput() *string
```

- *Type:* *string

---

##### `ServiceAccountIdInput`<sup>Optional</sup> <a name="ServiceAccountIdInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountIdInput"></a>

```go
func ServiceAccountIdInput() *string
```

- *Type:* *string

---

##### `StaticApiKeyInput`<sup>Optional</sup> <a name="StaticApiKeyInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyInput"></a>

```go
func StaticApiKeyInput() *string
```

- *Type:* *string

---

##### `StaticApiKeyWoInput`<sup>Optional</sup> <a name="StaticApiKeyWoInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoInput"></a>

```go
func StaticApiKeyWoInput() *string
```

- *Type:* *string

---

##### `StaticApiKeyWoVersionInput`<sup>Optional</sup> <a name="StaticApiKeyWoVersionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersionInput"></a>

```go
func StaticApiKeyWoVersionInput() *string
```

- *Type:* *string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.authType"></a>

```go
func AuthType() *string
```

- *Type:* *string

---

##### `PrivateKey`<sup>Required</sup> <a name="PrivateKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKey"></a>

```go
func PrivateKey() *string
```

- *Type:* *string

---

##### ~~`PrivateKeyWo`~~<sup>Required</sup> <a name="PrivateKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```go
func PrivateKeyWo() *string
```

- *Type:* *string

---

##### `PrivateKeyWoVersion`<sup>Required</sup> <a name="PrivateKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.privateKeyWoVersion"></a>

```go
func PrivateKeyWoVersion() *string
```

- *Type:* *string

---

##### `PublicKeyId`<sup>Required</sup> <a name="PublicKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.publicKeyId"></a>

```go
func PublicKeyId() *string
```

- *Type:* *string

---

##### `ServiceAccountId`<sup>Required</sup> <a name="ServiceAccountId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.serviceAccountId"></a>

```go
func ServiceAccountId() *string
```

- *Type:* *string

---

##### `StaticApiKey`<sup>Required</sup> <a name="StaticApiKey" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKey"></a>

```go
func StaticApiKey() *string
```

- *Type:* *string

---

##### ~~`StaticApiKeyWo`~~<sup>Required</sup> <a name="StaticApiKeyWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```go
func StaticApiKeyWo() *string
```

- *Type:* *string

---

##### `StaticApiKeyWoVersion`<sup>Required</sup> <a name="StaticApiKeyWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.staticApiKeyWoVersion"></a>

```go
func StaticApiKeyWoVersion() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountAuthenticationOutputReference <a name="IntegrationNebiusCloudAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountAuthenticationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountAuthenticationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth">PutNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resetNebiusCloudIntegrationAccountServiceAccountAuth">ResetNebiusCloudIntegrationAccountServiceAccountAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutNebiusCloudIntegrationAccountServiceAccountAuth` <a name="PutNebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth"></a>

```go
func PutNebiusCloudIntegrationAccountServiceAccountAuth(value IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.putNebiusCloudIntegrationAccountServiceAccountAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuth</a>

---

##### `ResetNebiusCloudIntegrationAccountServiceAccountAuth` <a name="ResetNebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.resetNebiusCloudIntegrationAccountServiceAccountAuth"></a>

```go
func ResetNebiusCloudIntegrationAccountServiceAccountAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuth">NebiusCloudIntegrationAccountServiceAccountAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuthInput">NebiusCloudIntegrationAccountServiceAccountAuthInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `NebiusCloudIntegrationAccountServiceAccountAuth`<sup>Required</sup> <a name="NebiusCloudIntegrationAccountServiceAccountAuth" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuth"></a>

```go
func NebiusCloudIntegrationAccountServiceAccountAuth() IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference">IntegrationNebiusCloudAccountAuthenticationNebiusCloudIntegrationAccountServiceAccountAuthOutputReference</a>

---

##### `NebiusCloudIntegrationAccountServiceAccountAuthInput`<sup>Optional</sup> <a name="NebiusCloudIntegrationAccountServiceAccountAuthInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.nebiusCloudIntegrationAccountServiceAccountAuthInput"></a>

```go
func NebiusCloudIntegrationAccountServiceAccountAuthInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountAuthenticationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetSettings">ResetSettings</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings"></a>

```go
func PutSettings(value IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettings</a>

---

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetEnabled"></a>

```go
func ResetEnabled()
```

##### `ResetSettings` <a name="ResetSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.resetSettings"></a>

```go
func ResetSettings()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settingsInput">SettingsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settings"></a>

```go
func Settings() IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.settingsInput"></a>

```go
func SettingsInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeyId">ResetAccessKeyId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecret">ResetAccessKeySecret</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWo">ResetAccessKeySecretWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWoVersion">ResetAccessKeySecretWoVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketName">ResetBucketName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketPrefixPath">ResetBucketPrefixPath</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketRegion">ResetBucketRegion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAccessKeyId` <a name="ResetAccessKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeyId"></a>

```go
func ResetAccessKeyId()
```

##### `ResetAccessKeySecret` <a name="ResetAccessKeySecret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecret"></a>

```go
func ResetAccessKeySecret()
```

##### `ResetAccessKeySecretWo` <a name="ResetAccessKeySecretWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWo"></a>

```go
func ResetAccessKeySecretWo()
```

##### `ResetAccessKeySecretWoVersion` <a name="ResetAccessKeySecretWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetAccessKeySecretWoVersion"></a>

```go
func ResetAccessKeySecretWoVersion()
```

##### `ResetBucketName` <a name="ResetBucketName" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketName"></a>

```go
func ResetBucketName()
```

##### `ResetBucketPrefixPath` <a name="ResetBucketPrefixPath" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketPrefixPath"></a>

```go
func ResetBucketPrefixPath()
```

##### `ResetBucketRegion` <a name="ResetBucketRegion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.resetBucketRegion"></a>

```go
func ResetBucketRegion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyIdInput">AccessKeyIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretInput">AccessKeySecretInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoInput">AccessKeySecretWoInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersionInput">AccessKeySecretWoVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketNameInput">BucketNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPathInput">BucketPrefixPathInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegionInput">BucketRegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyId">AccessKeyId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecret">AccessKeySecret</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWo">AccessKeySecretWo</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersion">AccessKeySecretWoVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketName">BucketName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPath">BucketPrefixPath</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegion">BucketRegion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AccessKeyIdInput`<sup>Optional</sup> <a name="AccessKeyIdInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyIdInput"></a>

```go
func AccessKeyIdInput() *string
```

- *Type:* *string

---

##### `AccessKeySecretInput`<sup>Optional</sup> <a name="AccessKeySecretInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretInput"></a>

```go
func AccessKeySecretInput() *string
```

- *Type:* *string

---

##### `AccessKeySecretWoInput`<sup>Optional</sup> <a name="AccessKeySecretWoInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoInput"></a>

```go
func AccessKeySecretWoInput() *string
```

- *Type:* *string

---

##### `AccessKeySecretWoVersionInput`<sup>Optional</sup> <a name="AccessKeySecretWoVersionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersionInput"></a>

```go
func AccessKeySecretWoVersionInput() *string
```

- *Type:* *string

---

##### `BucketNameInput`<sup>Optional</sup> <a name="BucketNameInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketNameInput"></a>

```go
func BucketNameInput() *string
```

- *Type:* *string

---

##### `BucketPrefixPathInput`<sup>Optional</sup> <a name="BucketPrefixPathInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPathInput"></a>

```go
func BucketPrefixPathInput() *string
```

- *Type:* *string

---

##### `BucketRegionInput`<sup>Optional</sup> <a name="BucketRegionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegionInput"></a>

```go
func BucketRegionInput() *string
```

- *Type:* *string

---

##### `AccessKeyId`<sup>Required</sup> <a name="AccessKeyId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeyId"></a>

```go
func AccessKeyId() *string
```

- *Type:* *string

---

##### `AccessKeySecret`<sup>Required</sup> <a name="AccessKeySecret" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecret"></a>

```go
func AccessKeySecret() *string
```

- *Type:* *string

---

##### ~~`AccessKeySecretWo`~~<sup>Required</sup> <a name="AccessKeySecretWo" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```go
func AccessKeySecretWo() *string
```

- *Type:* *string

---

##### `AccessKeySecretWoVersion`<sup>Required</sup> <a name="AccessKeySecretWoVersion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.accessKeySecretWoVersion"></a>

```go
func AccessKeySecretWoVersion() *string
```

- *Type:* *string

---

##### `BucketName`<sup>Required</sup> <a name="BucketName" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketName"></a>

```go
func BucketName() *string
```

- *Type:* *string

---

##### `BucketPrefixPath`<sup>Required</sup> <a name="BucketPrefixPath" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketPrefixPath"></a>

```go
func BucketPrefixPath() *string
```

- *Type:* *string

---

##### `BucketRegion`<sup>Required</sup> <a name="BucketRegion" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.bucketRegion"></a>

```go
func BucketRegion() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionSettingsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetSettings">ResetSettings</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings"></a>

```go
func PutSettings(value IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettings</a>

---

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetEnabled"></a>

```go
func ResetEnabled()
```

##### `ResetSettings` <a name="ResetSettings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.resetSettings"></a>

```go
func ResetSettings()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settingsInput">SettingsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settings"></a>

```go
func Settings() IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.settingsInput"></a>

```go
func SettingsInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resetEnabledServices">ResetEnabledServices</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabledServices` <a name="ResetEnabledServices" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.resetEnabledServices"></a>

```go
func ResetEnabledServices()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServicesInput">EnabledServicesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServices">EnabledServices</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `EnabledServicesInput`<sup>Optional</sup> <a name="EnabledServicesInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServicesInput"></a>

```go
func EnabledServicesInput() *[]*string
```

- *Type:* *[]*string

---

##### `EnabledServices`<sup>Required</sup> <a name="EnabledServices" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.enabledServices"></a>

```go
func EnabledServices() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsSettingsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.resetEnabled"></a>

```go
func ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference <a name="IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.resetEnabled"></a>

```go
func ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountDataflowsOutputReference <a name="IntegrationNebiusCloudAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountDataflowsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountDataflowsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection">PutNebiusCloudCostCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs">PutNebiusCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources">PutNebiusCloudResources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection">PutNebiusCloudServiceQuotaCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudCostCollection">ResetNebiusCloudCostCollection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudLogs">ResetNebiusCloudLogs</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudResources">ResetNebiusCloudResources</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudServiceQuotaCollection">ResetNebiusCloudServiceQuotaCollection</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutNebiusCloudCostCollection` <a name="PutNebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection"></a>

```go
func PutNebiusCloudCostCollection(value IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudCostCollection.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollection</a>

---

##### `PutNebiusCloudLogs` <a name="PutNebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs"></a>

```go
func PutNebiusCloudLogs(value IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudLogs.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogs</a>

---

##### `PutNebiusCloudResources` <a name="PutNebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources"></a>

```go
func PutNebiusCloudResources(value IntegrationNebiusCloudAccountDataflowsNebiusCloudResources)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudResources.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResources">IntegrationNebiusCloudAccountDataflowsNebiusCloudResources</a>

---

##### `PutNebiusCloudServiceQuotaCollection` <a name="PutNebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection"></a>

```go
func PutNebiusCloudServiceQuotaCollection(value IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.putNebiusCloudServiceQuotaCollection.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollection</a>

---

##### `ResetNebiusCloudCostCollection` <a name="ResetNebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudCostCollection"></a>

```go
func ResetNebiusCloudCostCollection()
```

##### `ResetNebiusCloudLogs` <a name="ResetNebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudLogs"></a>

```go
func ResetNebiusCloudLogs()
```

##### `ResetNebiusCloudResources` <a name="ResetNebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudResources"></a>

```go
func ResetNebiusCloudResources()
```

##### `ResetNebiusCloudServiceQuotaCollection` <a name="ResetNebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.resetNebiusCloudServiceQuotaCollection"></a>

```go
func ResetNebiusCloudServiceQuotaCollection()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollection">NebiusCloudCostCollection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogs">NebiusCloudLogs</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResources">NebiusCloudResources</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollection">NebiusCloudServiceQuotaCollection</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollectionInput">NebiusCloudCostCollectionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogsInput">NebiusCloudLogsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResourcesInput">NebiusCloudResourcesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollectionInput">NebiusCloudServiceQuotaCollectionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `NebiusCloudCostCollection`<sup>Required</sup> <a name="NebiusCloudCostCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollection"></a>

```go
func NebiusCloudCostCollection() IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudCostCollectionOutputReference</a>

---

##### `NebiusCloudLogs`<sup>Required</sup> <a name="NebiusCloudLogs" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogs"></a>

```go
func NebiusCloudLogs() IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudLogsOutputReference</a>

---

##### `NebiusCloudResources`<sup>Required</sup> <a name="NebiusCloudResources" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResources"></a>

```go
func NebiusCloudResources() IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudResourcesOutputReference</a>

---

##### `NebiusCloudServiceQuotaCollection`<sup>Required</sup> <a name="NebiusCloudServiceQuotaCollection" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollection"></a>

```go
func NebiusCloudServiceQuotaCollection() IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference">IntegrationNebiusCloudAccountDataflowsNebiusCloudServiceQuotaCollectionOutputReference</a>

---

##### `NebiusCloudCostCollectionInput`<sup>Optional</sup> <a name="NebiusCloudCostCollectionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudCostCollectionInput"></a>

```go
func NebiusCloudCostCollectionInput() interface{}
```

- *Type:* interface{}

---

##### `NebiusCloudLogsInput`<sup>Optional</sup> <a name="NebiusCloudLogsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudLogsInput"></a>

```go
func NebiusCloudLogsInput() interface{}
```

- *Type:* interface{}

---

##### `NebiusCloudResourcesInput`<sup>Optional</sup> <a name="NebiusCloudResourcesInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudResourcesInput"></a>

```go
func NebiusCloudResourcesInput() interface{}
```

- *Type:* interface{}

---

##### `NebiusCloudServiceQuotaCollectionInput`<sup>Optional</sup> <a name="NebiusCloudServiceQuotaCollectionInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.nebiusCloudServiceQuotaCollectionInput"></a>

```go
func NebiusCloudServiceQuotaCollectionInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountDataflowsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference <a name="IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resetClusterFilters">ResetClusterFilters</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetClusterFilters` <a name="ResetClusterFilters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.resetClusterFilters"></a>

```go
func ResetClusterFilters()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFiltersInput">ClusterFiltersInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFilters">ClusterFilters</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ClusterFiltersInput`<sup>Optional</sup> <a name="ClusterFiltersInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFiltersInput"></a>

```go
func ClusterFiltersInput() *[]*string
```

- *Type:* *[]*string

---

##### `ClusterFilters`<sup>Required</sup> <a name="ClusterFilters" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.clusterFilters"></a>

```go
func ClusterFilters() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationNebiusCloudAccountSettingsOutputReference <a name="IntegrationNebiusCloudAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationnebiuscloudaccount"

integrationnebiuscloudaccount.NewIntegrationNebiusCloudAccountSettingsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationNebiusCloudAccountSettingsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig">PutMetricsConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetAccountTags">ResetAccountTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetMetricsConfig">ResetMetricsConfig</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutMetricsConfig` <a name="PutMetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig"></a>

```go
func PutMetricsConfig(value IntegrationNebiusCloudAccountSettingsMetricsConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.putMetricsConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfig">IntegrationNebiusCloudAccountSettingsMetricsConfig</a>

---

##### `ResetAccountTags` <a name="ResetAccountTags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetAccountTags"></a>

```go
func ResetAccountTags()
```

##### `ResetMetricsConfig` <a name="ResetMetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.resetMetricsConfig"></a>

```go
func ResetMetricsConfig()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfig">MetricsConfig</a></code> | <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference">IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTagsInput">AccountTagsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfigInput">MetricsConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantIdInput">TenantIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTags">AccountTags</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantId">TenantId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MetricsConfig`<sup>Required</sup> <a name="MetricsConfig" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfig"></a>

```go
func MetricsConfig() IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference">IntegrationNebiusCloudAccountSettingsMetricsConfigOutputReference</a>

---

##### `AccountTagsInput`<sup>Optional</sup> <a name="AccountTagsInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTagsInput"></a>

```go
func AccountTagsInput() *[]*string
```

- *Type:* *[]*string

---

##### `MetricsConfigInput`<sup>Optional</sup> <a name="MetricsConfigInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.metricsConfigInput"></a>

```go
func MetricsConfigInput() interface{}
```

- *Type:* interface{}

---

##### `TenantIdInput`<sup>Optional</sup> <a name="TenantIdInput" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantIdInput"></a>

```go
func TenantIdInput() *string
```

- *Type:* *string

---

##### `AccountTags`<sup>Required</sup> <a name="AccountTags" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.accountTags"></a>

```go
func AccountTags() *[]*string
```

- *Type:* *[]*string

---

##### `TenantId`<sup>Required</sup> <a name="TenantId" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.tenantId"></a>

```go
func TenantId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationNebiusCloudAccount.IntegrationNebiusCloudAccountSettingsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



