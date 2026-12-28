# `integrationGithubCostsAccount` Submodule <a name="`integrationGithubCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationGithubCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationGithubCostsAccount <a name="IntegrationGithubCostsAccount" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account | datadog_integration_github_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.NewIntegrationGithubCostsAccount(scope Construct, id *string, config IntegrationGithubCostsAccountConfig) IntegrationGithubCostsAccount
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig">IntegrationGithubCostsAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig">IntegrationGithubCostsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings">PutSettings</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication"></a>

```go
func PutAuthentication(value IntegrationGithubCostsAccountAuthentication)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings"></a>

```go
func PutSettings(value IntegrationGithubCostsAccountSettings)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationGithubCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.IntegrationGithubCostsAccount_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.IntegrationGithubCostsAccount_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.IntegrationGithubCostsAccount_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.IntegrationGithubCostsAccount_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a IntegrationGithubCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the IntegrationGithubCostsAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing IntegrationGithubCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationGithubCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference">IntegrationGithubCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference">IntegrationGithubCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference">IntegrationGithubCostsAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settingsInput">SettingsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authentication"></a>

```go
func Authentication() IntegrationGithubCostsAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference">IntegrationGithubCostsAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.dataflows"></a>

```go
func Dataflows() IntegrationGithubCostsAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference">IntegrationGithubCostsAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settings"></a>

```go
func Settings() IntegrationGithubCostsAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference">IntegrationGithubCostsAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.authenticationInput"></a>

```go
func AuthenticationInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.settingsInput"></a>

```go
func SettingsInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccount.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationGithubCostsAccountAuthentication <a name="IntegrationGithubCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

&integrationgithubcostsaccount.IntegrationGithubCostsAccountAuthentication {
	GitHubCostsIntegrationAccountBearerTokenAuth: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.property.gitHubCostsIntegrationAccountBearerTokenAuth">GitHubCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `GitHubCostsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="GitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication.property.gitHubCostsIntegrationAccountBearerTokenAuth"></a>

```go
GitHubCostsIntegrationAccountBearerTokenAuth IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#git_hub_costs_integration_account_bearer_token_auth | IntegrationGithubCostsAccount#git_hub_costs_integration_account_bearer_token_auth}

---

### IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth <a name="IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

&integrationgithubcostsaccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth {
	AuthType: *string,
	Token: *string,
	TokenWo: *string,
	TokenWoVersion: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>*string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>*string</code> | For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>*string</code> | For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>*string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```go
AuthType *string
```

- *Type:* *string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#auth_type | IntegrationGithubCostsAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```go
Token *string
```

- *Type:* *string

For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes.

For an organization, a fine-grained personal access token owned by that organization and created by an organization owner, with the `Administration` organization permission set to read-only. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token | IntegrationGithubCostsAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```go
TokenWo *string
```

- *Type:* *string

For an enterprise, a personal access token (classic) from an Enterprise Admin user with the `manage_billing:enterprise` and `read:org` scopes.

For an organization, a fine-grained personal access token owned by that organization and created by an organization owner, with the `Administration` organization permission set to read-only. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token_wo | IntegrationGithubCostsAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```go
TokenWoVersion *string
```

- *Type:* *string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#token_wo_version | IntegrationGithubCostsAccount#token_wo_version}

---

### IntegrationGithubCostsAccountConfig <a name="IntegrationGithubCostsAccountConfig" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

&integrationgithubcostsaccount.IntegrationGithubCostsAccountConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Authentication: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication,
	Name: *string,
	Settings: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a></code> | Authentication configured on the GitHub Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.name">Name</a></code> | <code>*string</code> | Human-readable name of the GitHub Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a></code> | Settings configured on the GitHub Costs integration account. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.authentication"></a>

```go
Authentication IntegrationGithubCostsAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthentication">IntegrationGithubCostsAccountAuthentication</a>

Authentication configured on the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#authentication | IntegrationGithubCostsAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Human-readable name of the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#name | IntegrationGithubCostsAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountConfig.property.settings"></a>

```go
Settings IntegrationGithubCostsAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings">IntegrationGithubCostsAccountSettings</a>

Settings configured on the GitHub Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#settings | IntegrationGithubCostsAccount#settings}

---

### IntegrationGithubCostsAccountDataflows <a name="IntegrationGithubCostsAccountDataflows" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

&integrationgithubcostsaccount.IntegrationGithubCostsAccountDataflows {

}
```


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

&integrationgithubcostsaccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics {

}
```


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

&integrationgithubcostsaccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus {

}
```


### IntegrationGithubCostsAccountSettings <a name="IntegrationGithubCostsAccountSettings" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

&integrationgithubcostsaccount.IntegrationGithubCostsAccountSettings {
	EnterpriseName: *string,
	Tags: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.enterpriseName">EnterpriseName</a></code> | <code>*string</code> | Slug of the GitHub enterprise, as in `https://github.com/enterprises/<enterprise-name>`, or login of a GitHub organization, as in `https://github.com/<organization-name>`. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.tags">Tags</a></code> | <code>*string</code> | Comma-separated list of custom tags for this GitHub Costs account. |

---

##### `EnterpriseName`<sup>Required</sup> <a name="EnterpriseName" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.enterpriseName"></a>

```go
EnterpriseName *string
```

- *Type:* *string

Slug of the GitHub enterprise, as in `https://github.com/enterprises/<enterprise-name>`, or login of a GitHub organization, as in `https://github.com/<organization-name>`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#enterprise_name | IntegrationGithubCostsAccount#enterprise_name}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettings.property.tags"></a>

```go
Tags *string
```

- *Type:* *string

Comma-separated list of custom tags for this GitHub Costs account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/integration_github_costs_account#tags | IntegrationGithubCostsAccount#tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.NewIntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```go
func ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```go
func ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```go
func ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```go
func ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```go
func AuthTypeInput() *string
```

- *Type:* *string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```go
func TokenInput() *string
```

- *Type:* *string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```go
func TokenWoInput() *string
```

- *Type:* *string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```go
func TokenWoVersionInput() *string
```

- *Type:* *string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```go
func AuthType() *string
```

- *Type:* *string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```go
func Token() *string
```

- *Type:* *string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```go
func TokenWo() *string
```

- *Type:* *string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```go
func TokenWoVersion() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationGithubCostsAccountAuthenticationOutputReference <a name="IntegrationGithubCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.NewIntegrationGithubCostsAccountAuthenticationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationGithubCostsAccountAuthenticationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth">PutGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resetGitHubCostsIntegrationAccountBearerTokenAuth">ResetGitHubCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGitHubCostsIntegrationAccountBearerTokenAuth` <a name="PutGitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth"></a>

```go
func PutGitHubCostsIntegrationAccountBearerTokenAuth(value IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.putGitHubCostsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuth</a>

---

##### `ResetGitHubCostsIntegrationAccountBearerTokenAuth` <a name="ResetGitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.resetGitHubCostsIntegrationAccountBearerTokenAuth"></a>

```go
func ResetGitHubCostsIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuth">GitHubCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuthInput">GitHubCostsIntegrationAccountBearerTokenAuthInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `GitHubCostsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="GitHubCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuth"></a>

```go
func GitHubCostsIntegrationAccountBearerTokenAuth() IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationGithubCostsAccountAuthenticationGitHubCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `GitHubCostsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="GitHubCostsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.gitHubCostsIntegrationAccountBearerTokenAuthInput"></a>

```go
func GitHubCostsIntegrationAccountBearerTokenAuthInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.NewIntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.enabled">Enabled</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.enabled"></a>

```go
func Enabled() IResolvable
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.status"></a>

```go
func Status() IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetrics</a>

---


### IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference <a name="IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.NewIntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.health">Health</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.health"></a>

```go
func Health() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsStatus</a>

---


### IntegrationGithubCostsAccountDataflowsOutputReference <a name="IntegrationGithubCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.NewIntegrationGithubCostsAccountDataflowsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationGithubCostsAccountDataflowsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.githubCloudCostMetrics">GithubCloudCostMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows">IntegrationGithubCostsAccountDataflows</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `GithubCloudCostMetrics`<sup>Required</sup> <a name="GithubCloudCostMetrics" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.githubCloudCostMetrics"></a>

```go
func GithubCloudCostMetrics() IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference">IntegrationGithubCostsAccountDataflowsGithubCloudCostMetricsOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflowsOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationGithubCostsAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountDataflows">IntegrationGithubCostsAccountDataflows</a>

---


### IntegrationGithubCostsAccountSettingsOutputReference <a name="IntegrationGithubCostsAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/integrationgithubcostsaccount"

integrationgithubcostsaccount.NewIntegrationGithubCostsAccountSettingsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationGithubCostsAccountSettingsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.resetTags"></a>

```go
func ResetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseNameInput">EnterpriseNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tagsInput">TagsInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseName">EnterpriseName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tags">Tags</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `EnterpriseNameInput`<sup>Optional</sup> <a name="EnterpriseNameInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseNameInput"></a>

```go
func EnterpriseNameInput() *string
```

- *Type:* *string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tagsInput"></a>

```go
func TagsInput() *string
```

- *Type:* *string

---

##### `EnterpriseName`<sup>Required</sup> <a name="EnterpriseName" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.enterpriseName"></a>

```go
func EnterpriseName() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.tags"></a>

```go
func Tags() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationGithubCostsAccount.IntegrationGithubCostsAccountSettingsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



