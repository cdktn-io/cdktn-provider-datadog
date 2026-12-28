# `aiGatewayModelGroup` Submodule <a name="`aiGatewayModelGroup` Submodule" id="@cdktn/provider-datadog.aiGatewayModelGroup"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayModelGroup <a name="AiGatewayModelGroup" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group | datadog_ai_gateway_model_group}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaymodelgroup"

aigatewaymodelgroup.NewAiGatewayModelGroup(scope Construct, id *string, config AiGatewayModelGroupConfig) AiGatewayModelGroup
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig">AiGatewayModelGroupConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig">AiGatewayModelGroupConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode">ResetAllowFastMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt">ResetExpiresAt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel">ResetMaxReasoningLevel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds">ResetModelIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds">ResetProviderIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs">ResetRoutingRuleSlugs</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetAllowFastMode` <a name="ResetAllowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetAllowFastMode"></a>

```go
func ResetAllowFastMode()
```

##### `ResetExpiresAt` <a name="ResetExpiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetExpiresAt"></a>

```go
func ResetExpiresAt()
```

##### `ResetMaxReasoningLevel` <a name="ResetMaxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetMaxReasoningLevel"></a>

```go
func ResetMaxReasoningLevel()
```

##### `ResetModelIds` <a name="ResetModelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetModelIds"></a>

```go
func ResetModelIds()
```

##### `ResetProviderIds` <a name="ResetProviderIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetProviderIds"></a>

```go
func ResetProviderIds()
```

##### `ResetRoutingRuleSlugs` <a name="ResetRoutingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.resetRoutingRuleSlugs"></a>

```go
func ResetRoutingRuleSlugs()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaymodelgroup"

aigatewaymodelgroup.AiGatewayModelGroup_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaymodelgroup"

aigatewaymodelgroup.AiGatewayModelGroup_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaymodelgroup"

aigatewaymodelgroup.AiGatewayModelGroup_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaymodelgroup"

aigatewaymodelgroup.AiGatewayModelGroup_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a AiGatewayModelGroup resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the AiGatewayModelGroup to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing AiGatewayModelGroup that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayModelGroup to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired">Expired</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput">AllowFastModeInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput">ExpiresAtInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput">MaxReasoningLevelInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput">ModelIdsInput</a></code> | <code>*[]*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput">ProviderIdsInput</a></code> | <code>*[]*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput">RoutingRuleSlugsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode">AllowFastMode</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt">ExpiresAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel">MaxReasoningLevel</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds">ModelIds</a></code> | <code>*[]*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds">ProviderIds</a></code> | <code>*[]*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs">RoutingRuleSlugs</a></code> | <code>*[]*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Expired`<sup>Required</sup> <a name="Expired" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expired"></a>

```go
func Expired() IResolvable
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `AllowFastModeInput`<sup>Optional</sup> <a name="AllowFastModeInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastModeInput"></a>

```go
func AllowFastModeInput() interface{}
```

- *Type:* interface{}

---

##### `ExpiresAtInput`<sup>Optional</sup> <a name="ExpiresAtInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAtInput"></a>

```go
func ExpiresAtInput() *string
```

- *Type:* *string

---

##### `MaxReasoningLevelInput`<sup>Optional</sup> <a name="MaxReasoningLevelInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevelInput"></a>

```go
func MaxReasoningLevelInput() *string
```

- *Type:* *string

---

##### `ModelIdsInput`<sup>Optional</sup> <a name="ModelIdsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIdsInput"></a>

```go
func ModelIdsInput() *[]*f64
```

- *Type:* *[]*f64

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ProviderIdsInput`<sup>Optional</sup> <a name="ProviderIdsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIdsInput"></a>

```go
func ProviderIdsInput() *[]*f64
```

- *Type:* *[]*f64

---

##### `RoutingRuleSlugsInput`<sup>Optional</sup> <a name="RoutingRuleSlugsInput" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugsInput"></a>

```go
func RoutingRuleSlugsInput() *[]*string
```

- *Type:* *[]*string

---

##### `AllowFastMode`<sup>Required</sup> <a name="AllowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.allowFastMode"></a>

```go
func AllowFastMode() interface{}
```

- *Type:* interface{}

---

##### `ExpiresAt`<sup>Required</sup> <a name="ExpiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.expiresAt"></a>

```go
func ExpiresAt() *string
```

- *Type:* *string

---

##### `MaxReasoningLevel`<sup>Required</sup> <a name="MaxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.maxReasoningLevel"></a>

```go
func MaxReasoningLevel() *string
```

- *Type:* *string

---

##### `ModelIds`<sup>Required</sup> <a name="ModelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.modelIds"></a>

```go
func ModelIds() *[]*f64
```

- *Type:* *[]*f64

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `ProviderIds`<sup>Required</sup> <a name="ProviderIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.providerIds"></a>

```go
func ProviderIds() *[]*f64
```

- *Type:* *[]*f64

---

##### `RoutingRuleSlugs`<sup>Required</sup> <a name="RoutingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.routingRuleSlugs"></a>

```go
func RoutingRuleSlugs() *[]*string
```

- *Type:* *[]*string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroup.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayModelGroupConfig <a name="AiGatewayModelGroupConfig" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaymodelgroup"

&aigatewaymodelgroup.AiGatewayModelGroupConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
	AllowFastMode: interface{},
	ExpiresAt: *string,
	MaxReasoningLevel: *string,
	ModelIds: *[]*f64,
	ProviderIds: *[]*f64,
	RoutingRuleSlugs: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name">Name</a></code> | <code>*string</code> | Name of the model group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode">AllowFastMode</a></code> | <code>interface{}</code> | Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt">ExpiresAt</a></code> | <code>*string</code> | RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel">MaxReasoningLevel</a></code> | <code>*string</code> | Maximum reasoning level permitted for requests that use the group. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds">ModelIds</a></code> | <code>*[]*f64</code> | IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds">ProviderIds</a></code> | <code>*[]*f64</code> | IDs of selected providers. A provider selection covers the provider's current and future models. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs">RoutingRuleSlugs</a></code> | <code>*[]*string</code> | Slugs of selected routing rules, such as `coding-route`. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#name | AiGatewayModelGroup#name}

---

##### `AllowFastMode`<sup>Optional</sup> <a name="AllowFastMode" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.allowFastMode"></a>

```go
AllowFastMode interface{}
```

- *Type:* interface{}

Whether fast mode is allowed for the models and routing rules in the group. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#allow_fast_mode | AiGatewayModelGroup#allow_fast_mode}

---

##### `ExpiresAt`<sup>Optional</sup> <a name="ExpiresAt" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.expiresAt"></a>

```go
ExpiresAt *string
```

- *Type:* *string

RFC 3339 time when the model group stops granting access, such as `2027-01-31T17:00:00Z`, for a time-limited trial.

The API stores it in UTC at whole-second precision. It must be in the future when the model group is created; setting a past time on an existing model group expires it immediately. Remove the attribute to make the model group permanent again. Not supported on the default model group.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#expires_at | AiGatewayModelGroup#expires_at}

---

##### `MaxReasoningLevel`<sup>Optional</sup> <a name="MaxReasoningLevel" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.maxReasoningLevel"></a>

```go
MaxReasoningLevel *string
```

- *Type:* *string

Maximum reasoning level permitted for requests that use the group.

No group-specific limit applies when unset. Valid values are `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#max_reasoning_level | AiGatewayModelGroup#max_reasoning_level}

---

##### `ModelIds`<sup>Optional</sup> <a name="ModelIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.modelIds"></a>

```go
ModelIds *[]*f64
```

- *Type:* *[]*f64

IDs of individually selected model catalog entries. Individual selections do not include models added to a provider later.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#model_ids | AiGatewayModelGroup#model_ids}

---

##### `ProviderIds`<sup>Optional</sup> <a name="ProviderIds" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.providerIds"></a>

```go
ProviderIds *[]*f64
```

- *Type:* *[]*f64

IDs of selected providers. A provider selection covers the provider's current and future models.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#provider_ids | AiGatewayModelGroup#provider_ids}

---

##### `RoutingRuleSlugs`<sup>Optional</sup> <a name="RoutingRuleSlugs" id="@cdktn/provider-datadog.aiGatewayModelGroup.AiGatewayModelGroupConfig.property.routingRuleSlugs"></a>

```go
RoutingRuleSlugs *[]*string
```

- *Type:* *[]*string

Slugs of selected routing rules, such as `coding-route`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_model_group#routing_rule_slugs | AiGatewayModelGroup#routing_rule_slugs}

---



