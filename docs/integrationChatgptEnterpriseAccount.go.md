# `integrationChatgptEnterpriseAccount` Submodule <a name="`integrationChatgptEnterpriseAccount` Submodule" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationChatgptEnterpriseAccount <a name="IntegrationChatgptEnterpriseAccount" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account datadog_integration_chatgpt_enterprise_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccount(scope Construct, id *string, config IntegrationChatgptEnterpriseAccountConfig) IntegrationChatgptEnterpriseAccount
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig">IntegrationChatgptEnterpriseAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.Initializer.parameter.config"></a>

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

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putAuthentication"></a>

```go
func PutAuthentication(value IntegrationChatgptEnterpriseAccountAuthentication)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putDataflows"></a>

```go
func PutDataflows(value IntegrationChatgptEnterpriseAccountDataflows)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

---

##### `PutSettings` <a name="PutSettings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putSettings"></a>

```go
func PutSettings(value IntegrationChatgptEnterpriseAccountSettings)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.putSettings.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.resetDataflows"></a>

```go
func ResetDataflows()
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

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccount_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccount_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccount_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccount_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a IntegrationChatgptEnterpriseAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the IntegrationChatgptEnterpriseAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing IntegrationChatgptEnterpriseAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationChatgptEnterpriseAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference">IntegrationChatgptEnterpriseAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference">IntegrationChatgptEnterpriseAccountSettingsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settingsInput">SettingsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authentication"></a>

```go
func Authentication() IntegrationChatgptEnterpriseAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflows"></a>

```go
func Dataflows() IntegrationChatgptEnterpriseAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference">IntegrationChatgptEnterpriseAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settings"></a>

```go
func Settings() IntegrationChatgptEnterpriseAccountSettingsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference">IntegrationChatgptEnterpriseAccountSettingsOutputReference</a>

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.authenticationInput"></a>

```go
func AuthenticationInput() interface{}
```

- *Type:* interface{}

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.dataflowsInput"></a>

```go
func DataflowsInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SettingsInput`<sup>Optional</sup> <a name="SettingsInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.settingsInput"></a>

```go
func SettingsInput() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccount.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationChatgptEnterpriseAccountAuthentication <a name="IntegrationChatgptEnterpriseAccountAuthentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountAuthentication {
	ChatGptEnterpriseIntegrationAccountBearerTokenAuth: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth">ChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `ChatGptEnterpriseIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="ChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```go
ChatGptEnterpriseIntegrationAccountBearerTokenAuth IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chat_gpt_enterprise_integration_account_bearer_token_auth IntegrationChatgptEnterpriseAccount#chat_gpt_enterprise_integration_account_bearer_token_auth}

---

### IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth <a name="IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth {
	AuthType: *string,
	Token: *string,
	TokenWo: *string,
	TokenWoVersion: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>*string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>*string</code> | ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>*string</code> | ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>*string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.authType"></a>

```go
AuthType *string
```

- *Type:* *string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#auth_type IntegrationChatgptEnterpriseAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.token"></a>

```go
Token *string
```

- *Type:* *string

ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**.

Create it in the [OpenAI Admin Console](https://admin.openai.com/credentials?tab=admin-keys) of your ChatGPT Enterprise workspace, not in the API Platform admin-key console. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token IntegrationChatgptEnterpriseAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```go
TokenWo *string
```

- *Type:* *string

ChatGPT Enterprise admin API key with the **Costs** permission set to **Read** and every other permission category set to **None**.

Create it in the [OpenAI Admin Console](https://admin.openai.com/credentials?tab=admin-keys) of your ChatGPT Enterprise workspace, not in the API Platform admin-key console. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token_wo IntegrationChatgptEnterpriseAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```go
TokenWoVersion *string
```

- *Type:* *string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#token_wo_version IntegrationChatgptEnterpriseAccount#token_wo_version}

---

### IntegrationChatgptEnterpriseAccountConfig <a name="IntegrationChatgptEnterpriseAccountConfig" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Authentication: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication,
	Name: *string,
	Settings: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings,
	Dataflows: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a></code> | Authentication configured on the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.name">Name</a></code> | <code>*string</code> | Human-readable name of the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.settings">Settings</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a></code> | Settings configured on the ChatGPT Enterprise integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a></code> | Data Datadog collects from ChatGPT Enterprise, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.authentication"></a>

```go
Authentication IntegrationChatgptEnterpriseAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthentication">IntegrationChatgptEnterpriseAccountAuthentication</a>

Authentication configured on the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#authentication IntegrationChatgptEnterpriseAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Human-readable name of the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#name IntegrationChatgptEnterpriseAccount#name}

---

##### `Settings`<sup>Required</sup> <a name="Settings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.settings"></a>

```go
Settings IntegrationChatgptEnterpriseAccountSettings
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings">IntegrationChatgptEnterpriseAccountSettings</a>

Settings configured on the ChatGPT Enterprise integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#settings IntegrationChatgptEnterpriseAccount#settings}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountConfig.property.dataflows"></a>

```go
Dataflows IntegrationChatgptEnterpriseAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows">IntegrationChatgptEnterpriseAccountDataflows</a>

Data Datadog collects from ChatGPT Enterprise, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#dataflows IntegrationChatgptEnterpriseAccount#dataflows}

---

### IntegrationChatgptEnterpriseAccountDataflows <a name="IntegrationChatgptEnterpriseAccountDataflows" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountDataflows {
	ChatgptEnterpriseAgentConsole: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole,
	ChatgptEnterpriseCloudCostData: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseAgentConsole">ChatgptEnterpriseAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a></code> | Activity, token consumption, credits, and estimated usage costs across ChatGPT Chat, ChatGPT Work, and Codex, shown in Agent Console with breakdowns by product, model, and user where OpenAI provides them. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseCloudCostData">ChatgptEnterpriseCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a></code> | ChatGPT Enterprise costs from the OpenAI Costs API, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). These costs are excluded from Cloud Cost Management spend-monitored billing. Reported costs are estimates, not final invoice amounts. |

---

##### `ChatgptEnterpriseAgentConsole`<sup>Optional</sup> <a name="ChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseAgentConsole"></a>

```go
ChatgptEnterpriseAgentConsole IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

Activity, token consumption, credits, and estimated usage costs across ChatGPT Chat, ChatGPT Work, and Codex, shown in Agent Console with breakdowns by product, model, and user where OpenAI provides them.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chatgpt_enterprise_agent_console IntegrationChatgptEnterpriseAccount#chatgpt_enterprise_agent_console}

---

##### `ChatgptEnterpriseCloudCostData`<sup>Optional</sup> <a name="ChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflows.property.chatgptEnterpriseCloudCostData"></a>

```go
ChatgptEnterpriseCloudCostData IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

ChatGPT Enterprise costs from the OpenAI Costs API, which you can analyze in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). These costs are excluded from Cloud Cost Management spend-monitored billing. Reported costs are estimates, not final invoice amounts.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#chatgpt_enterprise_cloud_cost_data IntegrationChatgptEnterpriseAccount#chatgpt_enterprise_cloud_cost_data}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole {
	Enabled: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#enabled IntegrationChatgptEnterpriseAccount#enabled}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus {

}
```


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData {
	Enabled: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#enabled IntegrationChatgptEnterpriseAccount#enabled}

---

### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus {

}
```


### IntegrationChatgptEnterpriseAccountSettings <a name="IntegrationChatgptEnterpriseAccountSettings" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

&integrationchatgptenterpriseaccount.IntegrationChatgptEnterpriseAccountSettings {
	OpenaiOrgId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.property.openaiOrgId">OpenaiOrgId</a></code> | <code>*string</code> | OpenAI API Platform organization ID (`org-...`) that the Costs API uses for your Enterprise usage. This is not the ChatGPT workspace UUID or your Datadog organization ID. A value that does not match `^org-[A-Za-z0-9]+$` is rejected with a `422` response. |

---

##### `OpenaiOrgId`<sup>Required</sup> <a name="OpenaiOrgId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettings.property.openaiOrgId"></a>

```go
OpenaiOrgId *string
```

- *Type:* *string

OpenAI API Platform organization ID (`org-...`) that the Costs API uses for your Enterprise usage. This is not the ChatGPT workspace UUID or your Datadog organization ID. A value that does not match `^org-[A-Za-z0-9]+$` is rejected with a `422` response.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_chatgpt_enterprise_account#openai_org_id IntegrationChatgptEnterpriseAccount#openai_org_id}

---

## Classes <a name="Classes" id="Classes"></a>

### IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```go
func ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```go
func ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```go
func ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```go
func ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```go
func AuthTypeInput() *string
```

- *Type:* *string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```go
func TokenInput() *string
```

- *Type:* *string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```go
func TokenWoInput() *string
```

- *Type:* *string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```go
func TokenWoVersionInput() *string
```

- *Type:* *string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```go
func AuthType() *string
```

- *Type:* *string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```go
func Token() *string
```

- *Type:* *string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```go
func TokenWo() *string
```

- *Type:* *string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```go
func TokenWoVersion() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationChatgptEnterpriseAccountAuthenticationOutputReference <a name="IntegrationChatgptEnterpriseAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccountAuthenticationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationChatgptEnterpriseAccountAuthenticationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutChatGptEnterpriseIntegrationAccountBearerTokenAuth` <a name="PutChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.putChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```go
func PutChatGptEnterpriseIntegrationAccountBearerTokenAuth(value IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.putChatGptEnterpriseIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuth</a>

---

##### `ResetChatGptEnterpriseIntegrationAccountBearerTokenAuth` <a name="ResetChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.resetChatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```go
func ResetChatGptEnterpriseIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth">ChatGptEnterpriseIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuthInput">ChatGptEnterpriseIntegrationAccountBearerTokenAuthInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ChatGptEnterpriseIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="ChatGptEnterpriseIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuth"></a>

```go
func ChatGptEnterpriseIntegrationAccountBearerTokenAuth() IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference">IntegrationChatgptEnterpriseAccountAuthenticationChatGptEnterpriseIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `ChatGptEnterpriseIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="ChatGptEnterpriseIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.chatGptEnterpriseIntegrationAccountBearerTokenAuthInput"></a>

```go
func ChatGptEnterpriseIntegrationAccountBearerTokenAuthInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountAuthenticationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.status"></a>

```go
func Status() IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.health">Health</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.health"></a>

```go
func Health() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleStatus</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.resetEnabled"></a>

```go
func ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.status"></a>

```go
func Status() IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.health">Health</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.health"></a>

```go
func Health() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataStatus</a>

---


### IntegrationChatgptEnterpriseAccountDataflowsOutputReference <a name="IntegrationChatgptEnterpriseAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccountDataflowsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationChatgptEnterpriseAccountDataflowsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutChatgptEnterpriseAgentConsole` <a name="PutChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseAgentConsole"></a>

```go
func PutChatgptEnterpriseAgentConsole(value IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseAgentConsole.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsole</a>

---

##### `PutChatgptEnterpriseCloudCostData` <a name="PutChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseCloudCostData"></a>

```go
func PutChatgptEnterpriseCloudCostData(value IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.putChatgptEnterpriseCloudCostData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostData</a>

---

##### `ResetChatgptEnterpriseAgentConsole` <a name="ResetChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseAgentConsole"></a>

```go
func ResetChatgptEnterpriseAgentConsole()
```

##### `ResetChatgptEnterpriseCloudCostData` <a name="ResetChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.resetChatgptEnterpriseCloudCostData"></a>

```go
func ResetChatgptEnterpriseCloudCostData()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsole">ChatgptEnterpriseAgentConsole</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostData">ChatgptEnterpriseCloudCostData</a></code> | <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsoleInput">ChatgptEnterpriseAgentConsoleInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostDataInput">ChatgptEnterpriseCloudCostDataInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ChatgptEnterpriseAgentConsole`<sup>Required</sup> <a name="ChatgptEnterpriseAgentConsole" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsole"></a>

```go
func ChatgptEnterpriseAgentConsole() IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseAgentConsoleOutputReference</a>

---

##### `ChatgptEnterpriseCloudCostData`<sup>Required</sup> <a name="ChatgptEnterpriseCloudCostData" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostData"></a>

```go
func ChatgptEnterpriseCloudCostData() IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference">IntegrationChatgptEnterpriseAccountDataflowsChatgptEnterpriseCloudCostDataOutputReference</a>

---

##### `ChatgptEnterpriseAgentConsoleInput`<sup>Optional</sup> <a name="ChatgptEnterpriseAgentConsoleInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseAgentConsoleInput"></a>

```go
func ChatgptEnterpriseAgentConsoleInput() interface{}
```

- *Type:* interface{}

---

##### `ChatgptEnterpriseCloudCostDataInput`<sup>Optional</sup> <a name="ChatgptEnterpriseCloudCostDataInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.chatgptEnterpriseCloudCostDataInput"></a>

```go
func ChatgptEnterpriseCloudCostDataInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountDataflowsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationChatgptEnterpriseAccountSettingsOutputReference <a name="IntegrationChatgptEnterpriseAccountSettingsOutputReference" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationchatgptenterpriseaccount"

integrationchatgptenterpriseaccount.NewIntegrationChatgptEnterpriseAccountSettingsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationChatgptEnterpriseAccountSettingsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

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

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgIdInput">OpenaiOrgIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgId">OpenaiOrgId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `OpenaiOrgIdInput`<sup>Optional</sup> <a name="OpenaiOrgIdInput" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgIdInput"></a>

```go
func OpenaiOrgIdInput() *string
```

- *Type:* *string

---

##### `OpenaiOrgId`<sup>Required</sup> <a name="OpenaiOrgId" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.openaiOrgId"></a>

```go
func OpenaiOrgId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationChatgptEnterpriseAccount.IntegrationChatgptEnterpriseAccountSettingsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



