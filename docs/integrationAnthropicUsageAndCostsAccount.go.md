# `integrationAnthropicUsageAndCostsAccount` Submodule <a name="`integrationAnthropicUsageAndCostsAccount` Submodule" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### IntegrationAnthropicUsageAndCostsAccount <a name="IntegrationAnthropicUsageAndCostsAccount" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount"></a>

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account datadog_integration_anthropic_usage_and_costs_account}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccount(scope Construct, id *string, config IntegrationAnthropicUsageAndCostsAccountConfig) IntegrationAnthropicUsageAndCostsAccount
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig">IntegrationAnthropicUsageAndCostsAccountConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig">IntegrationAnthropicUsageAndCostsAccountConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication">PutAuthentication</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows">PutDataflows</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetDataflows">ResetDataflows</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAuthentication` <a name="PutAuthentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication"></a>

```go
func PutAuthentication(value IntegrationAnthropicUsageAndCostsAccountAuthentication)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putAuthentication.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

---

##### `PutDataflows` <a name="PutDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows"></a>

```go
func PutDataflows(value IntegrationAnthropicUsageAndCostsAccountDataflows)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.putDataflows.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

---

##### `ResetDataflows` <a name="ResetDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.resetDataflows"></a>

```go
func ResetDataflows()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccount_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccount_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccount_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccount_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a IntegrationAnthropicUsageAndCostsAccount resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the IntegrationAnthropicUsageAndCostsAccount to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing IntegrationAnthropicUsageAndCostsAccount that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#import import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the IntegrationAnthropicUsageAndCostsAccount to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authenticationInput">AuthenticationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflowsInput">DataflowsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.name">Name</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authentication"></a>

```go
func Authentication() IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference</a>

---

##### `Dataflows`<sup>Required</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflows"></a>

```go
func Dataflows() IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `AuthenticationInput`<sup>Optional</sup> <a name="AuthenticationInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.authenticationInput"></a>

```go
func AuthenticationInput() interface{}
```

- *Type:* interface{}

---

##### `DataflowsInput`<sup>Optional</sup> <a name="DataflowsInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.dataflowsInput"></a>

```go
func DataflowsInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccount.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### IntegrationAnthropicUsageAndCostsAccountAuthentication <a name="IntegrationAnthropicUsageAndCostsAccountAuthentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountAuthentication {
	AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth">AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | The bearer token authentication method configured on the account. |

---

##### `AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Optional</sup> <a name="AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```go
AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

The bearer token authentication method configured on the account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_usage_and_costs_integration_account_bearer_token_auth IntegrationAnthropicUsageAndCostsAccount#anthropic_usage_and_costs_integration_account_bearer_token_auth}

---

### IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth {
	AuthType: *string,
	Token: *string,
	TokenWo: *string,
	TokenWoVersion: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType">AuthType</a></code> | <code>*string</code> | The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.token">Token</a></code> | <code>*string</code> | Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo">TokenWo</a></code> | <code>*string</code> | Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion">TokenWoVersion</a></code> | <code>*string</code> | Version trigger for token_wo rotation. String length must be at least 1. |

---

##### `AuthType`<sup>Optional</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.authType"></a>

```go
AuthType *string
```

- *Type:* *string

The authentication method type. Valid values are `bearer_token`. Defaults to `"bearer_token"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#auth_type IntegrationAnthropicUsageAndCostsAccount#auth_type}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.token"></a>

```go
Token *string
```

- *Type:* *string

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. Exactly one of `token` or `token_wo` must be set. Prefer `token_wo`, which Terraform 1.11+ keeps out of state; this attribute is stored in Terraform state.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token IntegrationAnthropicUsageAndCostsAccount#token}

---

##### `TokenWo`<sup>Optional</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWo"></a>

```go
TokenWo *string
```

- *Type:* *string

Anthropic Admin API key with permission to read usage and cost data, or an Analytics API key with the `read:analytics` scope.

Generate an Admin API key in the Anthropic Console under **Settings > Admin Keys**. This write-only value is not stored in Terraform state. Requires Terraform 1.11+.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo IntegrationAnthropicUsageAndCostsAccount#token_wo}

---

##### `TokenWoVersion`<sup>Optional</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.property.tokenWoVersion"></a>

```go
TokenWoVersion *string
```

- *Type:* *string

Version trigger for token_wo rotation. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#token_wo_version IntegrationAnthropicUsageAndCostsAccount#token_wo_version}

---

### IntegrationAnthropicUsageAndCostsAccountConfig <a name="IntegrationAnthropicUsageAndCostsAccountConfig" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Authentication: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication,
	Name: *string,
	Dataflows: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.authentication">Authentication</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a></code> | Authentication configured on the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.name">Name</a></code> | <code>*string</code> | Human-readable name of the Anthropic Usage and Costs integration account. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dataflows">Dataflows</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a></code> | Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Authentication`<sup>Required</sup> <a name="Authentication" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.authentication"></a>

```go
Authentication IntegrationAnthropicUsageAndCostsAccountAuthentication
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthentication">IntegrationAnthropicUsageAndCostsAccountAuthentication</a>

Authentication configured on the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#authentication IntegrationAnthropicUsageAndCostsAccount#authentication}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Human-readable name of the Anthropic Usage and Costs integration account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#name IntegrationAnthropicUsageAndCostsAccount#name}

---

##### `Dataflows`<sup>Optional</sup> <a name="Dataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountConfig.property.dataflows"></a>

```go
Dataflows IntegrationAnthropicUsageAndCostsAccountDataflows
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows">IntegrationAnthropicUsageAndCostsAccountDataflows</a>

Data Datadog collects from Anthropic Usage and Costs, keyed by dataflow ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#dataflows IntegrationAnthropicUsageAndCostsAccount#dataflows}

---

### IntegrationAnthropicUsageAndCostsAccountDataflows <a name="IntegrationAnthropicUsageAndCostsAccountDataflows" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountDataflows {
	AnthropicCloudCostMetrics: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.property.anthropicCloudCostMetrics">AnthropicCloudCostMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a></code> | Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data. |

---

##### `AnthropicCloudCostMetrics`<sup>Optional</sup> <a name="AnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflows.property.anthropicCloudCostMetrics"></a>

```go
AnthropicCloudCostMetrics IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

Anthropic costs by model, workspace, and service tier, in [Cloud Cost Management](https://docs.datadoghq.com/cloud_cost_management/). Requires Cloud Cost Management on your Datadog organization. Without it, this dataflow collects no data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#anthropic_cloud_cost_metrics IntegrationAnthropicUsageAndCostsAccount#anthropic_cloud_cost_metrics}

---

### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics {
	Enabled: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether Datadog collects this data. |

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether Datadog collects this data.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.34.0/docs/resources/integration_anthropic_usage_and_costs_account#enabled IntegrationAnthropicUsageAndCostsAccount#enabled}

---

### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus {

}
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics {

}
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus {

}
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics {

}
```


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

&integrationanthropicusageandcostsaccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus {

}
```


## Classes <a name="Classes" id="Classes"></a>

### IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType">ResetAuthType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo">ResetTokenWo</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion">ResetTokenWoVersion</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetAuthType` <a name="ResetAuthType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetAuthType"></a>

```go
func ResetAuthType()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetToken"></a>

```go
func ResetToken()
```

##### `ResetTokenWo` <a name="ResetTokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWo"></a>

```go
func ResetTokenWo()
```

##### `ResetTokenWoVersion` <a name="ResetTokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.resetTokenWoVersion"></a>

```go
func ResetTokenWoVersion()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput">AuthTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput">TokenInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput">TokenWoInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput">TokenWoVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType">AuthType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token">Token</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo">TokenWo</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion">TokenWoVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AuthTypeInput`<sup>Optional</sup> <a name="AuthTypeInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authTypeInput"></a>

```go
func AuthTypeInput() *string
```

- *Type:* *string

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenInput"></a>

```go
func TokenInput() *string
```

- *Type:* *string

---

##### `TokenWoInput`<sup>Optional</sup> <a name="TokenWoInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoInput"></a>

```go
func TokenWoInput() *string
```

- *Type:* *string

---

##### `TokenWoVersionInput`<sup>Optional</sup> <a name="TokenWoVersionInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersionInput"></a>

```go
func TokenWoVersionInput() *string
```

- *Type:* *string

---

##### `AuthType`<sup>Required</sup> <a name="AuthType" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.authType"></a>

```go
func AuthType() *string
```

- *Type:* *string

---

##### `Token`<sup>Required</sup> <a name="Token" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.token"></a>

```go
func Token() *string
```

- *Type:* *string

---

##### ~~`TokenWo`~~<sup>Required</sup> <a name="TokenWo" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWo"></a>

- *Deprecated:* Write-only: the provider never returns this value; reading it always yields null by protocol contract. The getter remains for compatibility and will be removed in a future prebuilt-provider major.

```go
func TokenWo() *string
```

- *Type:* *string

---

##### `TokenWoVersion`<sup>Required</sup> <a name="TokenWoVersion" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.tokenWoVersion"></a>

```go
func TokenWoVersion() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">PutAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">ResetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="PutAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```go
func PutAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth(value IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.putAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a>

---

##### `ResetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth` <a name="ResetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.resetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```go
func ResetAnthropicUsageAndCostsIntegrationAccountBearerTokenAuth()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth">AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput">AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth`<sup>Required</sup> <a name="AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuth"></a>

```go
func AnthropicUsageAndCostsIntegrationAccountBearerTokenAuth() IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference">IntegrationAnthropicUsageAndCostsAccountAuthenticationAnthropicUsageAndCostsIntegrationAccountBearerTokenAuthOutputReference</a>

---

##### `AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput`<sup>Optional</sup> <a name="AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.anthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput"></a>

```go
func AnthropicUsageAndCostsIntegrationAccountBearerTokenAuthInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountAuthenticationOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resetEnabled">ResetEnabled</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.resetEnabled"></a>

```go
func ResetEnabled()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.status"></a>

```go
func Status() IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference</a>

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.health">Health</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.health"></a>

```go
func Health() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.enabled">Enabled</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.enabled"></a>

```go
func Enabled() IResolvable
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.status"></a>

```go
func Status() IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.health">Health</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.health"></a>

```go
func Health() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.enabled">Enabled</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.status">Status</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.enabled"></a>

```go
func Enabled() IResolvable
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.status"></a>

```go
func Status() IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetrics</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.health">Health</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.message">Message</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Health`<sup>Required</sup> <a name="Health" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.health"></a>

```go
func Health() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.message"></a>

```go
func Message() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatusOutputReference.property.internalValue"></a>

```go
func InternalValue() IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsStatus</a>

---


### IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference <a name="IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference"></a>

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v17/integrationanthropicusageandcostsaccount"

integrationanthropicusageandcostsaccount.NewIntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics">PutAnthropicCloudCostMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resetAnthropicCloudCostMetrics">ResetAnthropicCloudCostMetrics</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnthropicCloudCostMetrics` <a name="PutAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics"></a>

```go
func PutAnthropicCloudCostMetrics(value IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.putAnthropicCloudCostMetrics.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetrics</a>

---

##### `ResetAnthropicCloudCostMetrics` <a name="ResetAnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.resetAnthropicCloudCostMetrics"></a>

```go
func ResetAnthropicCloudCostMetrics()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetrics">AnthropicCloudCostMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicUsageMetrics">AnthropicUsageMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.claudeDailyUsageDoraMetrics">ClaudeDailyUsageDoraMetrics</a></code> | <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetricsInput">AnthropicCloudCostMetricsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AnthropicCloudCostMetrics`<sup>Required</sup> <a name="AnthropicCloudCostMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetrics"></a>

```go
func AnthropicCloudCostMetrics() IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicCloudCostMetricsOutputReference</a>

---

##### `AnthropicUsageMetrics`<sup>Required</sup> <a name="AnthropicUsageMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicUsageMetrics"></a>

```go
func AnthropicUsageMetrics() IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsAnthropicUsageMetricsOutputReference</a>

---

##### `ClaudeDailyUsageDoraMetrics`<sup>Required</sup> <a name="ClaudeDailyUsageDoraMetrics" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.claudeDailyUsageDoraMetrics"></a>

```go
func ClaudeDailyUsageDoraMetrics() IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference">IntegrationAnthropicUsageAndCostsAccountDataflowsClaudeDailyUsageDoraMetricsOutputReference</a>

---

##### `AnthropicCloudCostMetricsInput`<sup>Optional</sup> <a name="AnthropicCloudCostMetricsInput" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.anthropicCloudCostMetricsInput"></a>

```go
func AnthropicCloudCostMetricsInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.integrationAnthropicUsageAndCostsAccount.IntegrationAnthropicUsageAndCostsAccountDataflowsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



