# `aiGatewayRoutingRule` Submodule <a name="`aiGatewayRoutingRule` Submodule" id="@cdktn/provider-datadog.aiGatewayRoutingRule"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayRoutingRule <a name="AiGatewayRoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule | datadog_ai_gateway_routing_rule}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.NewAiGatewayRoutingRule(scope Construct, id *string, config AiGatewayRoutingRuleConfig) AiGatewayRoutingRule
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig">AiGatewayRoutingRuleConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig">AiGatewayRoutingRuleConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers">PutTiers</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutTiers` <a name="PutTiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers"></a>

```go
func PutTiers(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.putTiers.parameter.value"></a>

- *Type:* interface{}

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.AiGatewayRoutingRule_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.AiGatewayRoutingRule_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.AiGatewayRoutingRule_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.AiGatewayRoutingRule_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a AiGatewayRoutingRule resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the AiGatewayRoutingRule to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing AiGatewayRoutingRule that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayRoutingRule to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.routeId">RouteId</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiers">Tiers</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList">AiGatewayRoutingRuleTiersList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slugInput">SlugInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiersInput">TiersInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slug">Slug</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `RouteId`<sup>Required</sup> <a name="RouteId" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.routeId"></a>

```go
func RouteId() *f64
```

- *Type:* *f64

---

##### `Tiers`<sup>Required</sup> <a name="Tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiers"></a>

```go
func Tiers() AiGatewayRoutingRuleTiersList
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList">AiGatewayRoutingRuleTiersList</a>

---

##### `SlugInput`<sup>Optional</sup> <a name="SlugInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slugInput"></a>

```go
func SlugInput() *string
```

- *Type:* *string

---

##### `TiersInput`<sup>Optional</sup> <a name="TiersInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tiersInput"></a>

```go
func TiersInput() interface{}
```

- *Type:* interface{}

---

##### `Slug`<sup>Required</sup> <a name="Slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.slug"></a>

```go
func Slug() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRule.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayRoutingRuleConfig <a name="AiGatewayRoutingRuleConfig" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

&aigatewayroutingrule.AiGatewayRoutingRuleConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Slug: *string,
	Tiers: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.slug">Slug</a></code> | <code>*string</code> | Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.tiers">Tiers</a></code> | <code>interface{}</code> | Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Slug`<sup>Required</sup> <a name="Slug" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.slug"></a>

```go
Slug *string
```

- *Type:* *string

Organization-unique slug of the routing rule, in lowercase kebab case. Changing it replaces the routing rule.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#slug | AiGatewayRoutingRule#slug}

---

##### `Tiers`<sup>Required</sup> <a name="Tiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleConfig.property.tiers"></a>

```go
Tiers interface{}
```

- *Type:* interface{}

Ordered fallback tiers. The gateway routes to a destination in the first tier and falls back to later tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#tiers | AiGatewayRoutingRule#tiers}

---

### AiGatewayRoutingRuleTiers <a name="AiGatewayRoutingRuleTiers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

&aigatewayroutingrule.AiGatewayRoutingRuleTiers {
	Targets: interface{},
	Classifier: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier,
	Ordering: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.targets">Targets</a></code> | <code>interface{}</code> | Destinations in the tier, in order. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.classifier">Classifier</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a></code> | Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.ordering">Ordering</a></code> | <code>*string</code> | How the tier orders its targets. |

---

##### `Targets`<sup>Required</sup> <a name="Targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.targets"></a>

```go
Targets interface{}
```

- *Type:* interface{}

Destinations in the tier, in order.

A target is either a model, set with `provider` and `model`, or another routing rule, set with `routing_rule`. A routing rule target must be the only target in its tier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#targets | AiGatewayRoutingRule#targets}

---

##### `Classifier`<sup>Optional</sup> <a name="Classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.classifier"></a>

```go
Classifier AiGatewayRoutingRuleTiersClassifier
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

Decision model of a `classified` tier. Required on a `classified` tier and not allowed on others.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#classifier | AiGatewayRoutingRule#classifier}

---

##### `Ordering`<sup>Optional</sup> <a name="Ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiers.property.ordering"></a>

```go
Ordering *string
```

- *Type:* *string

How the tier orders its targets.

`configured` tries them in the order listed. `weighted_affinity` spreads requests by each target's `weight`. `classified`, which lets a decision model pick one target by its `rubric`, is allowed only on the first tier. Valid values are `configured`, `weighted_affinity`, `classified`. Defaults to `"configured"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#ordering | AiGatewayRoutingRule#ordering}

---

### AiGatewayRoutingRuleTiersClassifier <a name="AiGatewayRoutingRuleTiersClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

&aigatewayroutingrule.AiGatewayRoutingRuleTiersClassifier {
	Model: *string,
	Provider: *string,
	ConfidenceThreshold: *f64,
	Context: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.model">Model</a></code> | <code>*string</code> | Canonical name of the decision model on that provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.provider">Provider</a></code> | <code>*string</code> | Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.confidenceThreshold">ConfidenceThreshold</a></code> | <code>*f64</code> | Minimum confidence that the picked target must reach. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.context">Context</a></code> | <code>*string</code> | Prompt that tells the decision model about the rule's traffic, up to 2000 characters. |

---

##### `Model`<sup>Required</sup> <a name="Model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.model"></a>

```go
Model *string
```

- *Type:* *string

Canonical name of the decision model on that provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.provider"></a>

```go
Provider *string
```

- *Type:* *string

Slug of the provider that serves the decision model. It must be an OpenAI, Baseten, or TypeSafe provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

##### `ConfidenceThreshold`<sup>Optional</sup> <a name="ConfidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.confidenceThreshold"></a>

```go
ConfidenceThreshold *f64
```

- *Type:* *f64

Minimum confidence that the picked target must reach.

If the confidence is lower, the request goes to the default target. Value must be between 0.000000 and 1.000000. Defaults to `0.5`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#confidence_threshold | AiGatewayRoutingRule#confidence_threshold}

---

##### `Context`<sup>Optional</sup> <a name="Context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier.property.context"></a>

```go
Context *string
```

- *Type:* *string

Prompt that tells the decision model about the rule's traffic, up to 2000 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#context | AiGatewayRoutingRule#context}

---

### AiGatewayRoutingRuleTiersTargets <a name="AiGatewayRoutingRuleTiersTargets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

&aigatewayroutingrule.AiGatewayRoutingRuleTiersTargets {
	Default: interface{},
	Model: *string,
	Provider: *string,
	ReasoningLevel: *string,
	RoutingRule: *string,
	Rubric: *string,
	Weight: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.default">Default</a></code> | <code>interface{}</code> | Marks the default target of a `classified` tier, which receives requests that don't match any rubric. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.model">Model</a></code> | <code>*string</code> | Model to route to. Required for a model target. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.provider">Provider</a></code> | <code>*string</code> | Slug of the provider to route to, or `*` to route to any provider that serves the model. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.reasoningLevel">ReasoningLevel</a></code> | <code>*string</code> | Reasoning effort override for a model target. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.routingRule">RoutingRule</a></code> | <code>*string</code> | Slug of another routing rule to route to. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.rubric">Rubric</a></code> | <code>*string</code> | Description of when the decision model should pick this target, up to 300 characters. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.weight">Weight</a></code> | <code>*f64</code> | Relative weight of the target in a `weighted_affinity` tier. |

---

##### `Default`<sup>Optional</sup> <a name="Default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.default"></a>

```go
Default interface{}
```

- *Type:* interface{}

Marks the default target of a `classified` tier, which receives requests that don't match any rubric.

Each `classified` tier must have exactly one default target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#default | AiGatewayRoutingRule#default}

---

##### `Model`<sup>Optional</sup> <a name="Model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.model"></a>

```go
Model *string
```

- *Type:* *string

Model to route to. Required for a model target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#model | AiGatewayRoutingRule#model}

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.provider"></a>

```go
Provider *string
```

- *Type:* *string

Slug of the provider to route to, or `*` to route to any provider that serves the model.

Required for a model target.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#provider | AiGatewayRoutingRule#provider}

---

##### `ReasoningLevel`<sup>Optional</sup> <a name="ReasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.reasoningLevel"></a>

```go
ReasoningLevel *string
```

- *Type:* *string

Reasoning effort override for a model target.

When unset, the caller's and provider's defaults apply. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#reasoning_level | AiGatewayRoutingRule#reasoning_level}

---

##### `RoutingRule`<sup>Optional</sup> <a name="RoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.routingRule"></a>

```go
RoutingRule *string
```

- *Type:* *string

Slug of another routing rule to route to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#routing_rule | AiGatewayRoutingRule#routing_rule}

---

##### `Rubric`<sup>Optional</sup> <a name="Rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.rubric"></a>

```go
Rubric *string
```

- *Type:* *string

Description of when the decision model should pick this target, up to 300 characters.

Required on every target of a `classified` tier except the default one, and not allowed in other tiers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#rubric | AiGatewayRoutingRule#rubric}

---

##### `Weight`<sup>Optional</sup> <a name="Weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargets.property.weight"></a>

```go
Weight *f64
```

- *Type:* *f64

Relative weight of the target in a `weighted_affinity` tier.

The API uses 1 when it's unset. Not allowed in other tiers. Value must be between 1 and 10000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_routing_rule#weight | AiGatewayRoutingRule#weight}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayRoutingRuleTiersClassifierOutputReference <a name="AiGatewayRoutingRuleTiersClassifierOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.NewAiGatewayRoutingRuleTiersClassifierOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AiGatewayRoutingRuleTiersClassifierOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetConfidenceThreshold">ResetConfidenceThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetContext">ResetContext</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetConfidenceThreshold` <a name="ResetConfidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetConfidenceThreshold"></a>

```go
func ResetConfidenceThreshold()
```

##### `ResetContext` <a name="ResetContext" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.resetContext"></a>

```go
func ResetContext()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThresholdInput">ConfidenceThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.contextInput">ContextInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.modelInput">ModelInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.providerInput">ProviderInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThreshold">ConfidenceThreshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.context">Context</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.model">Model</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.provider">Provider</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ConfidenceThresholdInput`<sup>Optional</sup> <a name="ConfidenceThresholdInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThresholdInput"></a>

```go
func ConfidenceThresholdInput() *f64
```

- *Type:* *f64

---

##### `ContextInput`<sup>Optional</sup> <a name="ContextInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.contextInput"></a>

```go
func ContextInput() *string
```

- *Type:* *string

---

##### `ModelInput`<sup>Optional</sup> <a name="ModelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.modelInput"></a>

```go
func ModelInput() *string
```

- *Type:* *string

---

##### `ProviderInput`<sup>Optional</sup> <a name="ProviderInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.providerInput"></a>

```go
func ProviderInput() *string
```

- *Type:* *string

---

##### `ConfidenceThreshold`<sup>Required</sup> <a name="ConfidenceThreshold" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.confidenceThreshold"></a>

```go
func ConfidenceThreshold() *f64
```

- *Type:* *f64

---

##### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.context"></a>

```go
func Context() *string
```

- *Type:* *string

---

##### `Model`<sup>Required</sup> <a name="Model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.model"></a>

```go
func Model() *string
```

- *Type:* *string

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.provider"></a>

```go
func Provider() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AiGatewayRoutingRuleTiersList <a name="AiGatewayRoutingRuleTiersList" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.NewAiGatewayRoutingRuleTiersList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) AiGatewayRoutingRuleTiersList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get"></a>

```go
func Get(index *f64) AiGatewayRoutingRuleTiersOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AiGatewayRoutingRuleTiersOutputReference <a name="AiGatewayRoutingRuleTiersOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.NewAiGatewayRoutingRuleTiersOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) AiGatewayRoutingRuleTiersOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier">PutClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets">PutTargets</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetClassifier">ResetClassifier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetOrdering">ResetOrdering</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutClassifier` <a name="PutClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier"></a>

```go
func PutClassifier(value AiGatewayRoutingRuleTiersClassifier)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putClassifier.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifier">AiGatewayRoutingRuleTiersClassifier</a>

---

##### `PutTargets` <a name="PutTargets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets"></a>

```go
func PutTargets(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.putTargets.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetClassifier` <a name="ResetClassifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetClassifier"></a>

```go
func ResetClassifier()
```

##### `ResetOrdering` <a name="ResetOrdering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.resetOrdering"></a>

```go
func ResetOrdering()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifier">Classifier</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference">AiGatewayRoutingRuleTiersClassifierOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targets">Targets</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList">AiGatewayRoutingRuleTiersTargetsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifierInput">ClassifierInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.orderingInput">OrderingInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targetsInput">TargetsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.ordering">Ordering</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Classifier`<sup>Required</sup> <a name="Classifier" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifier"></a>

```go
func Classifier() AiGatewayRoutingRuleTiersClassifierOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersClassifierOutputReference">AiGatewayRoutingRuleTiersClassifierOutputReference</a>

---

##### `Targets`<sup>Required</sup> <a name="Targets" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targets"></a>

```go
func Targets() AiGatewayRoutingRuleTiersTargetsList
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList">AiGatewayRoutingRuleTiersTargetsList</a>

---

##### `ClassifierInput`<sup>Optional</sup> <a name="ClassifierInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.classifierInput"></a>

```go
func ClassifierInput() interface{}
```

- *Type:* interface{}

---

##### `OrderingInput`<sup>Optional</sup> <a name="OrderingInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.orderingInput"></a>

```go
func OrderingInput() *string
```

- *Type:* *string

---

##### `TargetsInput`<sup>Optional</sup> <a name="TargetsInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.targetsInput"></a>

```go
func TargetsInput() interface{}
```

- *Type:* interface{}

---

##### `Ordering`<sup>Required</sup> <a name="Ordering" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.ordering"></a>

```go
func Ordering() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AiGatewayRoutingRuleTiersTargetsList <a name="AiGatewayRoutingRuleTiersTargetsList" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.NewAiGatewayRoutingRuleTiersTargetsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) AiGatewayRoutingRuleTiersTargetsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get"></a>

```go
func Get(index *f64) AiGatewayRoutingRuleTiersTargetsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### AiGatewayRoutingRuleTiersTargetsOutputReference <a name="AiGatewayRoutingRuleTiersTargetsOutputReference" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayroutingrule"

aigatewayroutingrule.NewAiGatewayRoutingRuleTiersTargetsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) AiGatewayRoutingRuleTiersTargetsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetDefault">ResetDefault</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetModel">ResetModel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetProvider">ResetProvider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetReasoningLevel">ResetReasoningLevel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRoutingRule">ResetRoutingRule</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRubric">ResetRubric</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetWeight">ResetWeight</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDefault` <a name="ResetDefault" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetDefault"></a>

```go
func ResetDefault()
```

##### `ResetModel` <a name="ResetModel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetModel"></a>

```go
func ResetModel()
```

##### `ResetProvider` <a name="ResetProvider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetProvider"></a>

```go
func ResetProvider()
```

##### `ResetReasoningLevel` <a name="ResetReasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetReasoningLevel"></a>

```go
func ResetReasoningLevel()
```

##### `ResetRoutingRule` <a name="ResetRoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRoutingRule"></a>

```go
func ResetRoutingRule()
```

##### `ResetRubric` <a name="ResetRubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetRubric"></a>

```go
func ResetRubric()
```

##### `ResetWeight` <a name="ResetWeight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.resetWeight"></a>

```go
func ResetWeight()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.defaultInput">DefaultInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.modelInput">ModelInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.providerInput">ProviderInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevelInput">ReasoningLevelInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRuleInput">RoutingRuleInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubricInput">RubricInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weightInput">WeightInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.default">Default</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.model">Model</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.provider">Provider</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevel">ReasoningLevel</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRule">RoutingRule</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubric">Rubric</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weight">Weight</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DefaultInput`<sup>Optional</sup> <a name="DefaultInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.defaultInput"></a>

```go
func DefaultInput() interface{}
```

- *Type:* interface{}

---

##### `ModelInput`<sup>Optional</sup> <a name="ModelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.modelInput"></a>

```go
func ModelInput() *string
```

- *Type:* *string

---

##### `ProviderInput`<sup>Optional</sup> <a name="ProviderInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.providerInput"></a>

```go
func ProviderInput() *string
```

- *Type:* *string

---

##### `ReasoningLevelInput`<sup>Optional</sup> <a name="ReasoningLevelInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevelInput"></a>

```go
func ReasoningLevelInput() *string
```

- *Type:* *string

---

##### `RoutingRuleInput`<sup>Optional</sup> <a name="RoutingRuleInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRuleInput"></a>

```go
func RoutingRuleInput() *string
```

- *Type:* *string

---

##### `RubricInput`<sup>Optional</sup> <a name="RubricInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubricInput"></a>

```go
func RubricInput() *string
```

- *Type:* *string

---

##### `WeightInput`<sup>Optional</sup> <a name="WeightInput" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weightInput"></a>

```go
func WeightInput() *f64
```

- *Type:* *f64

---

##### `Default`<sup>Required</sup> <a name="Default" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.default"></a>

```go
func Default() interface{}
```

- *Type:* interface{}

---

##### `Model`<sup>Required</sup> <a name="Model" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.model"></a>

```go
func Model() *string
```

- *Type:* *string

---

##### `Provider`<sup>Required</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.provider"></a>

```go
func Provider() *string
```

- *Type:* *string

---

##### `ReasoningLevel`<sup>Required</sup> <a name="ReasoningLevel" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.reasoningLevel"></a>

```go
func ReasoningLevel() *string
```

- *Type:* *string

---

##### `RoutingRule`<sup>Required</sup> <a name="RoutingRule" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.routingRule"></a>

```go
func RoutingRule() *string
```

- *Type:* *string

---

##### `Rubric`<sup>Required</sup> <a name="Rubric" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.rubric"></a>

```go
func Rubric() *string
```

- *Type:* *string

---

##### `Weight`<sup>Required</sup> <a name="Weight" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.weight"></a>

```go
func Weight() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayRoutingRule.AiGatewayRoutingRuleTiersTargetsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



