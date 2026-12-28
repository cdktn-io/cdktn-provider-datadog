# `aiGatewayBudget` Submodule <a name="`aiGatewayBudget` Submodule" id="@cdktn/provider-datadog.aiGatewayBudget"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayBudget <a name="AiGatewayBudget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget | datadog_ai_gateway_budget}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

aigatewaybudget.NewAiGatewayBudget(scope Construct, id *string, config AiGatewayBudgetConfig) AiGatewayBudget
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig">AiGatewayBudgetConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig">AiGatewayBudgetConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector">PutSelector</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetApplyToCurrentPeriod">ResetApplyToCurrentPeriod</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetEnabled">ResetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetSelector">ResetSelector</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTeamId">ResetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetUserId">ResetUserId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetWarningThreshold">ResetWarningThreshold</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutSelector` <a name="PutSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector"></a>

```go
func PutSelector(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.putSelector.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetApplyToCurrentPeriod` <a name="ResetApplyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetApplyToCurrentPeriod"></a>

```go
func ResetApplyToCurrentPeriod()
```

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetEnabled"></a>

```go
func ResetEnabled()
```

##### `ResetSelector` <a name="ResetSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetSelector"></a>

```go
func ResetSelector()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTags"></a>

```go
func ResetTags()
```

##### `ResetTeamId` <a name="ResetTeamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetTeamId"></a>

```go
func ResetTeamId()
```

##### `ResetUserId` <a name="ResetUserId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetUserId"></a>

```go
func ResetUserId()
```

##### `ResetWarningThreshold` <a name="ResetWarningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.resetWarningThreshold"></a>

```go
func ResetWarningThreshold()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

aigatewaybudget.AiGatewayBudget_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

aigatewaybudget.AiGatewayBudget_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

aigatewaybudget.AiGatewayBudget_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

aigatewaybudget.AiGatewayBudget_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a AiGatewayBudget resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the AiGatewayBudget to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing AiGatewayBudget that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayBudget to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.monitorId">MonitorId</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selector">Selector</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList">AiGatewayBudgetSelectorList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriodInput">ApplyToCurrentPeriodInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocentsInput">CapacityMicrocentsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcementInput">EnforcementInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selectorInput">SelectorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tagsInput">TagsInput</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamIdInput">TeamIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userIdInput">UserIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThresholdInput">WarningThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicyInput">WindowPolicyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriod">ApplyToCurrentPeriod</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocents">CapacityMicrocents</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcement">Enforcement</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tags">Tags</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamId">TeamId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userId">UserId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThreshold">WarningThreshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicy">WindowPolicy</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `MonitorId`<sup>Required</sup> <a name="MonitorId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.monitorId"></a>

```go
func MonitorId() *f64
```

- *Type:* *f64

---

##### `Selector`<sup>Required</sup> <a name="Selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selector"></a>

```go
func Selector() AiGatewayBudgetSelectorList
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList">AiGatewayBudgetSelectorList</a>

---

##### `ApplyToCurrentPeriodInput`<sup>Optional</sup> <a name="ApplyToCurrentPeriodInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriodInput"></a>

```go
func ApplyToCurrentPeriodInput() interface{}
```

- *Type:* interface{}

---

##### `CapacityMicrocentsInput`<sup>Optional</sup> <a name="CapacityMicrocentsInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocentsInput"></a>

```go
func CapacityMicrocentsInput() *f64
```

- *Type:* *f64

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `EnforcementInput`<sup>Optional</sup> <a name="EnforcementInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcementInput"></a>

```go
func EnforcementInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SelectorInput`<sup>Optional</sup> <a name="SelectorInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.selectorInput"></a>

```go
func SelectorInput() interface{}
```

- *Type:* interface{}

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tagsInput"></a>

```go
func TagsInput() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `TeamIdInput`<sup>Optional</sup> <a name="TeamIdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamIdInput"></a>

```go
func TeamIdInput() *string
```

- *Type:* *string

---

##### `UserIdInput`<sup>Optional</sup> <a name="UserIdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userIdInput"></a>

```go
func UserIdInput() *string
```

- *Type:* *string

---

##### `WarningThresholdInput`<sup>Optional</sup> <a name="WarningThresholdInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThresholdInput"></a>

```go
func WarningThresholdInput() *f64
```

- *Type:* *f64

---

##### `WindowPolicyInput`<sup>Optional</sup> <a name="WindowPolicyInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicyInput"></a>

```go
func WindowPolicyInput() *string
```

- *Type:* *string

---

##### `ApplyToCurrentPeriod`<sup>Required</sup> <a name="ApplyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.applyToCurrentPeriod"></a>

```go
func ApplyToCurrentPeriod() interface{}
```

- *Type:* interface{}

---

##### `CapacityMicrocents`<sup>Required</sup> <a name="CapacityMicrocents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.capacityMicrocents"></a>

```go
func CapacityMicrocents() *f64
```

- *Type:* *f64

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `Enforcement`<sup>Required</sup> <a name="Enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.enforcement"></a>

```go
func Enforcement() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tags"></a>

```go
func Tags() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `TeamId`<sup>Required</sup> <a name="TeamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.teamId"></a>

```go
func TeamId() *string
```

- *Type:* *string

---

##### `UserId`<sup>Required</sup> <a name="UserId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.userId"></a>

```go
func UserId() *string
```

- *Type:* *string

---

##### `WarningThreshold`<sup>Required</sup> <a name="WarningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.warningThreshold"></a>

```go
func WarningThreshold() *f64
```

- *Type:* *f64

---

##### `WindowPolicy`<sup>Required</sup> <a name="WindowPolicy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.windowPolicy"></a>

```go
func WindowPolicy() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudget.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayBudgetConfig <a name="AiGatewayBudgetConfig" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

&aigatewaybudget.AiGatewayBudgetConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	CapacityMicrocents: *f64,
	Enforcement: *string,
	Name: *string,
	WindowPolicy: *string,
	ApplyToCurrentPeriod: interface{},
	Enabled: interface{},
	Selector: interface{},
	Tags: *map[string]*string,
	TeamId: *string,
	UserId: *string,
	WarningThreshold: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.capacityMicrocents">CapacityMicrocents</a></code> | <code>*f64</code> | Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enforcement">Enforcement</a></code> | <code>*string</code> | Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.name">Name</a></code> | <code>*string</code> | Name of the budget. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.windowPolicy">WindowPolicy</a></code> | <code>*string</code> | UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.applyToCurrentPeriod">ApplyToCurrentPeriod</a></code> | <code>interface{}</code> | Whether a change to `capacity_microcents` also applies to the current period. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether the budget is active. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.selector">Selector</a></code> | <code>interface{}</code> | Dimension rules that make this budget a template budget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.tags">Tags</a></code> | <code>*map[string]*string</code> | Scope tags, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.teamId">TeamId</a></code> | <code>*string</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.userId">UserId</a></code> | <code>*string</code> | UUID of a Datadog user. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.warningThreshold">WarningThreshold</a></code> | <code>*f64</code> | Fraction of capacity that triggers a warning from the budget's monitor. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `CapacityMicrocents`<sup>Required</sup> <a name="CapacityMicrocents" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.capacityMicrocents"></a>

```go
CapacityMicrocents *f64
```

- *Type:* *f64

Spend allowed per period, in microcents: one US dollar is 100,000,000 microcents.

A change applies from the next period unless `apply_to_current_period` is `true`. Value must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#capacity_microcents | AiGatewayBudget#capacity_microcents}

---

##### `Enforcement`<sup>Required</sup> <a name="Enforcement" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enforcement"></a>

```go
Enforcement *string
```

- *Type:* *string

Whether the budget rejects requests over its capacity (`BLOCK`) or only notifies (`NOTIFY`). Valid values are `BLOCK`, `NOTIFY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enforcement | AiGatewayBudget#enforcement}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the budget. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#name | AiGatewayBudget#name}

---

##### `WindowPolicy`<sup>Required</sup> <a name="WindowPolicy" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.windowPolicy"></a>

```go
WindowPolicy *string
```

- *Type:* *string

UTC accounting period of the budget. Changing it replaces the budget. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#window_policy | AiGatewayBudget#window_policy}

---

##### `ApplyToCurrentPeriod`<sup>Optional</sup> <a name="ApplyToCurrentPeriod" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.applyToCurrentPeriod"></a>

```go
ApplyToCurrentPeriod interface{}
```

- *Type:* interface{}

Whether a change to `capacity_microcents` also applies to the current period.

When `false`, the current period keeps its capacity. Not supported for budgets with a `selector`. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#apply_to_current_period | AiGatewayBudget#apply_to_current_period}

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether the budget is active. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#enabled | AiGatewayBudget#enabled}

---

##### `Selector`<sup>Optional</sup> <a name="Selector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.selector"></a>

```go
Selector interface{}
```

- *Type:* interface{}

Dimension rules that make this budget a template budget.

Each combination of values for the dimensions with `per_value = true` gets its own budget instance, and each request counts toward the instance that matches its values. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#selector | AiGatewayBudget#selector}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.tags"></a>

```go
Tags *map[string]*string
```

- *Type:* *map[string]*string

Scope tags, such as `provider`, `model`, or `ml_app`.

A request counts toward the budget when it has all of these tags. Keys must be lowercase. Changing them replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#tags | AiGatewayBudget#tags}

---

##### `TeamId`<sup>Optional</sup> <a name="TeamId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.teamId"></a>

```go
TeamId *string
```

- *Type:* *string

UUID of a Datadog Team.

When set, only requests attributed to this team count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#team_id | AiGatewayBudget#team_id}

---

##### `UserId`<sup>Optional</sup> <a name="UserId" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.userId"></a>

```go
UserId *string
```

- *Type:* *string

UUID of a Datadog user.

When set, only this user's requests count toward the budget. Changing it replaces the budget.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#user_id | AiGatewayBudget#user_id}

---

##### `WarningThreshold`<sup>Optional</sup> <a name="WarningThreshold" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetConfig.property.warningThreshold"></a>

```go
WarningThreshold *f64
```

- *Type:* *f64

Fraction of capacity that triggers a warning from the budget's monitor.

Must be greater than 0 and at most 1. Defaults to `0.9`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#warning_threshold | AiGatewayBudget#warning_threshold}

---

### AiGatewayBudgetSelector <a name="AiGatewayBudgetSelector" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

&aigatewaybudget.AiGatewayBudgetSelector {
	Dim: *string,
	PerValue: interface{},
	Values: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.dim">Dim</a></code> | <code>*string</code> | Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.perValue">PerValue</a></code> | <code>interface{}</code> | Whether each matched value gets its own budget instance. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.values">Values</a></code> | <code>*[]*string</code> | Values the dimension must have. Omit to match any value, including requests that don't have the dimension. |

---

##### `Dim`<sup>Required</sup> <a name="Dim" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.dim"></a>

```go
Dim *string
```

- *Type:* *string

Dimension to match: `user_id`, `team_id`, `model`, `provider`, or `tag:<key>` with a lowercase key.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#dim | AiGatewayBudget#dim}

---

##### `PerValue`<sup>Optional</sup> <a name="PerValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.perValue"></a>

```go
PerValue interface{}
```

- *Type:* interface{}

Whether each matched value gets its own budget instance.

When `false`, spend is pooled across all matched values. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#per_value | AiGatewayBudget#per_value}

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelector.property.values"></a>

```go
Values *[]*string
```

- *Type:* *[]*string

Values the dimension must have. Omit to match any value, including requests that don't have the dimension.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_budget#values | AiGatewayBudget#values}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayBudgetSelectorList <a name="AiGatewayBudgetSelectorList" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

aigatewaybudget.NewAiGatewayBudgetSelectorList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) AiGatewayBudgetSelectorList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get"></a>

```go
func Get(index *f64) AiGatewayBudgetSelectorOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AiGatewayBudgetSelectorOutputReference <a name="AiGatewayBudgetSelectorOutputReference" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaybudget"

aigatewaybudget.NewAiGatewayBudgetSelectorOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) AiGatewayBudgetSelectorOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetPerValue">ResetPerValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetValues">ResetValues</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetPerValue` <a name="ResetPerValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetPerValue"></a>

```go
func ResetPerValue()
```

##### `ResetValues` <a name="ResetValues" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.resetValues"></a>

```go
func ResetValues()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dimInput">DimInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValueInput">PerValueInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.valuesInput">ValuesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dim">Dim</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValue">PerValue</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.values">Values</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DimInput`<sup>Optional</sup> <a name="DimInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dimInput"></a>

```go
func DimInput() *string
```

- *Type:* *string

---

##### `PerValueInput`<sup>Optional</sup> <a name="PerValueInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValueInput"></a>

```go
func PerValueInput() interface{}
```

- *Type:* interface{}

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.valuesInput"></a>

```go
func ValuesInput() *[]*string
```

- *Type:* *[]*string

---

##### `Dim`<sup>Required</sup> <a name="Dim" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.dim"></a>

```go
func Dim() *string
```

- *Type:* *string

---

##### `PerValue`<sup>Required</sup> <a name="PerValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.perValue"></a>

```go
func PerValue() interface{}
```

- *Type:* interface{}

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.values"></a>

```go
func Values() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayBudget.AiGatewayBudgetSelectorOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



