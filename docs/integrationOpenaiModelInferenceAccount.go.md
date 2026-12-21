# `integrationOpenaiModelInferenceAccount` Submodule <a name="`integrationOpenaiModelInferenceAccount` Submodule" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationOpenaiModelInferenceAccount <a name="IntegrationOpenaiModelInferenceAccount" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account datadog_integration_openai_model_inference_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccount(scope Construct, id *string, config IntegrationOpenaiModelInferenceAccountConfig) IntegrationOpenaiModelInferenceAccount
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig">IntegrationOpenaiModelInferenceAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig">IntegrationOpenaiModelInferenceAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings">PutSettings</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication"></a>

```go
func PutAuthentication(value IntegrationOpenaiModelInferenceAccountAuthentication)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows"></a>

```go
func PutDataflows(value IntegrationOpenaiModelInferenceAccountDataflows)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings"></a>

```go
func PutSettings(value IntegrationOpenaiModelInferenceAccountSettings)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.resetDataflows"></a>

```go
func ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccount_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccount_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccount_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccount_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a IntegrationOpenaiModelInferenceAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the IntegrationOpenaiModelInferenceAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing IntegrationOpenaiModelInferenceAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationOpenaiModelInferenceAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference">IntegrationOpenaiModelInferenceAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settingsInput">SettingsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authentication"></a>

```go
func Authentication() IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflows"></a>

```go
func Dataflows() IntegrationOpenaiModelInferenceAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settings"></a>

```go
func Settings() IntegrationOpenaiModelInferenceAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference">IntegrationOpenaiModelInferenceAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.authenticationInput"></a>

```go
func AuthenticationInput() interface{}
```

- *Type:* interface{}

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.dataflowsInput"></a>

```go
func DataflowsInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.settingsInput"></a>

```go
func SettingsInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccount.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationOpenaiModelInferenceAccountAuthentication <a name="IntegrationOpenaiModelInferenceAccountAuthentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountAuthentication {
	OpenAiModelInferenceIntegrationAccountBearerTokenAuth: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.property.openAiModelInferenceIntegrationAccountBearerTokenAuth">OpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `OpenAiModelInferenceIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="OpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication.property.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```go
OpenAiModelInferenceIntegrationAccountBearerTokenAuth IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#open_ai_model_inference_integration_account_bearer_token_auth IntegrationOpenaiModelInferenceAccount#open_ai_model_inference_integration_account_bearer_token_auth}

---

### IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth {
	AuthType: *string,
	Token: *string,
	TokenWo: *string,
	TokenWoVersion: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>*string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>*string</code> | A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>*string</code> | A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>*string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.authType"></a>

```go
AuthType *string
```

- *Type:* *string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#auth_type IntegrationOpenaiModelInferenceAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.token"></a>

```go
Token *string
```

- *Type:* *string

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token IntegrationOpenaiModelInferenceAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```go
TokenWo *string
```

- *Type:* *string

A standard or project-scoped OpenAI API key with Write permission for model capabilities, so it can call the OpenAI chat completions endpoint.

Create it under **API keys** in the [OpenAI platform](https://platform.openai.com/). Admin keys cannot call model endpoints; to collect organization usage and cost data, use the OpenAI Usage and Costs integration with an admin key. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo IntegrationOpenaiModelInferenceAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```go
TokenWoVersion *string
```

- *Type:* *string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#token_wo_version IntegrationOpenaiModelInferenceAccount#token_wo_version}

---

### IntegrationOpenaiModelInferenceAccountConfig <a name="IntegrationOpenaiModelInferenceAccountConfig" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Authentication: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication,
	Name: *string,
	Settings: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings,
	Dataflows: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a></code> | Authentication configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.name">Name</a></code> | <code>*string</code> | Human-readable name of the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a></code> | Settings configured on the OpenAI Model Inference integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a></code> | Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.authentication"></a>

```go
Authentication IntegrationOpenaiModelInferenceAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthentication">IntegrationOpenaiModelInferenceAccountAuthentication</a>

Authentication configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#authentication IntegrationOpenaiModelInferenceAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Human-readable name of the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#name IntegrationOpenaiModelInferenceAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.settings"></a>

```go
Settings IntegrationOpenaiModelInferenceAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings">IntegrationOpenaiModelInferenceAccountSettings</a>

Settings configured on the OpenAI Model Inference integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#settings IntegrationOpenaiModelInferenceAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountConfig.property.dataflows"></a>

```go
Dataflows IntegrationOpenaiModelInferenceAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows">IntegrationOpenaiModelInferenceAccountDataflows</a>

Data Datadog collects from OpenAI Model Inference, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#dataflows IntegrationOpenaiModelInferenceAccount#dataflows}

---

### IntegrationOpenaiModelInferenceAccountDataflows <a name="IntegrationOpenaiModelInferenceAccountDataflows" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountDataflows {
	OpenaiLlmCompletions: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions,
	OpenaiProjectCloudCostData: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiLlmCompletions">OpenaiLlmCompletions</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a></code> | Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/). |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiProjectCloudCostData">OpenaiProjectCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a></code> | Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). |

---

##### `OpenaiLlmCompletions`<sup>Optional</sup> <a name="OpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiLlmCompletions"></a>

```go
OpenaiLlmCompletions IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

Makes the key in `authentication` available to run evaluations in [LLM Observability](https://docs.datadoghq.com/llm_observability/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_llm_completions IntegrationOpenaiModelInferenceAccount#openai_llm_completions}

---

##### `OpenaiProjectCloudCostData`<sup>Optional</sup> <a name="OpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflows.property.openaiProjectCloudCostData"></a>

```go
OpenaiProjectCloudCostData IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

Costs of the OpenAI project that owns the key in `authentication`. Analyze these costs in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#openai_project_cloud_cost_data IntegrationOpenaiModelInferenceAccount#openai_project_cloud_cost_data}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions {
	Enabled: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus {

}
```


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData {
	Enabled: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#enabled IntegrationOpenaiModelInferenceAccount#enabled}

---

### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus {

}
```


### IntegrationOpenaiModelInferenceAccountSettings <a name="IntegrationOpenaiModelInferenceAccountSettings" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

&integrationopenaimodelinferenceaccount.IntegrationOpenaiModelInferenceAccountSettings {
	CustomTags: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.property.customTags">CustomTags</a></code> | <code>*string</code> | Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`. |

---

##### `CustomTags`<sup>Optional</sup> <a name="CustomTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettings.property.customTags"></a>

```go
CustomTags *string
```

- *Type:* *string

Comma-separated list of custom tags applied to the data collected for this account, for example `team:ai,env:prod`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_openai_model_inference_account#custom_tags IntegrationOpenaiModelInferenceAccount#custom_tags}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```go
func ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```go
func ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```go
func ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```go
func ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```go
func AuthTypeInput() *string
```

- *Type:* *string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```go
func TokenInput() *string
```

- *Type:* *string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```go
func TokenWoInput() *string
```

- *Type:* *string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```go
func TokenWoVersionInput() *string
```

- *Type:* *string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```go
func AuthType() *string
```

- *Type:* *string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```go
func Token() *string
```

- *Type:* *string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```go
func TokenWo() *string
```

- *Type:* *string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```go
func TokenWoVersion() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference <a name="IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccountAuthenticationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth">PutOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth">ResetOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenAiModelInferenceIntegrationAccountBearerTokenAuth` <a name="PutOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```go
func PutOpenAiModelInferenceIntegrationAccountBearerTokenAuth(value IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.putOpenAiModelInferenceIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuth</a>

---

##### `ResetOpenAiModelInferenceIntegrationAccountBearerTokenAuth` <a name="ResetOpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.resetOpenAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```go
func ResetOpenAiModelInferenceIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuth">OpenAiModelInferenceIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuthInput">OpenAiModelInferenceIntegrationAccountBearerTokenAuthInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `OpenAiModelInferenceIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="OpenAiModelInferenceIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuth"></a>

```go
func OpenAiModelInferenceIntegrationAccountBearerTokenAuth() IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference">IntegrationOpenaiModelInferenceAccountAuthenticationOpenAiModelInferenceIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `OpenAiModelInferenceIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="OpenAiModelInferenceIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.openAiModelInferenceIntegrationAccountBearerTokenAuthInput"></a>

```go
func OpenAiModelInferenceIntegrationAccountBearerTokenAuthInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountAuthenticationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.resetEnabled"></a>

```go
func ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.status"></a>

```go
func Status() IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.health">Health</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.health"></a>

```go
func Health() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsStatus</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.resetEnabled"></a>

```go
func ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.status"></a>

```go
func Status() IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.health">Health</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.health"></a>

```go
func Health() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataStatus</a>

---


### IntegrationOpenaiModelInferenceAccountDataflowsOutputReference <a name="IntegrationOpenaiModelInferenceAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccountDataflowsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationOpenaiModelInferenceAccountDataflowsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions">PutOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData">PutOpenaiProjectCloudCostData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiLlmCompletions">ResetOpenaiLlmCompletions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiProjectCloudCostData">ResetOpenaiProjectCloudCostData</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutOpenaiLlmCompletions` <a name="PutOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions"></a>

```go
func PutOpenaiLlmCompletions(value IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiLlmCompletions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletions</a>

---

##### `PutOpenaiProjectCloudCostData` <a name="PutOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData"></a>

```go
func PutOpenaiProjectCloudCostData(value IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.putOpenaiProjectCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostData</a>

---

##### `ResetOpenaiLlmCompletions` <a name="ResetOpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiLlmCompletions"></a>

```go
func ResetOpenaiLlmCompletions()
```

##### `ResetOpenaiProjectCloudCostData` <a name="ResetOpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.resetOpenaiProjectCloudCostData"></a>

```go
func ResetOpenaiProjectCloudCostData()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletions">OpenaiLlmCompletions</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostData">OpenaiProjectCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletionsInput">OpenaiLlmCompletionsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostDataInput">OpenaiProjectCloudCostDataInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `OpenaiLlmCompletions`<sup>Required</sup> <a name="OpenaiLlmCompletions" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletions"></a>

```go
func OpenaiLlmCompletions() IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiLlmCompletionsOutputReference</a>

---

##### `OpenaiProjectCloudCostData`<sup>Required</sup> <a name="OpenaiProjectCloudCostData" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostData"></a>

```go
func OpenaiProjectCloudCostData() IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference">IntegrationOpenaiModelInferenceAccountDataflowsOpenaiProjectCloudCostDataOutputReference</a>

---

##### `OpenaiLlmCompletionsInput`<sup>Optional</sup> <a name="OpenaiLlmCompletionsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiLlmCompletionsInput"></a>

```go
func OpenaiLlmCompletionsInput() interface{}
```

- *Type:* interface{}

---

##### `OpenaiProjectCloudCostDataInput`<sup>Optional</sup> <a name="OpenaiProjectCloudCostDataInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.openaiProjectCloudCostDataInput"></a>

```go
func OpenaiProjectCloudCostDataInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountDataflowsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationOpenaiModelInferenceAccountSettingsOutputReference <a name="IntegrationOpenaiModelInferenceAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationopenaimodelinferenceaccount"

integrationopenaimodelinferenceaccount.NewIntegrationOpenaiModelInferenceAccountSettingsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationOpenaiModelInferenceAccountSettingsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resetCustomTags">ResetCustomTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCustomTags` <a name="ResetCustomTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.resetCustomTags"></a>

```go
func ResetCustomTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTagsInput">CustomTagsInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTags">CustomTags</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CustomTagsInput`<sup>Optional</sup> <a name="CustomTagsInput" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTagsInput"></a>

```go
func CustomTagsInput() *string
```

- *Type:* *string

---

##### `CustomTags`<sup>Required</sup> <a name="CustomTags" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.customTags"></a>

```go
func CustomTags() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationOpenaiModelInferenceAccount.IntegrationOpenaiModelInferenceAccountSettingsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



