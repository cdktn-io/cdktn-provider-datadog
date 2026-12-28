# `eventPipeline` Submodule <a name="`eventPipeline` Submodule" id="@cdktn/provider-datadog.eventPipeline"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### EventPipeline <a name="EventPipeline" id="@cdktn/provider-datadog.eventPipeline.EventPipeline"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline | datadog_event_pipeline}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipeline(scope Construct, id *string, config EventPipelineConfig) EventPipeline
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig">EventPipelineConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig">EventPipelineConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter">PutFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors">PutProcessors</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetFilter">ResetFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetProcessors">ResetProcessors</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutFilter` <a name="PutFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter"></a>

```go
func PutFilter(value EventPipelineFilter)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

---

##### `PutProcessors` <a name="PutProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors"></a>

```go
func PutProcessors(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.putProcessors.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetDescription"></a>

```go
func ResetDescription()
```

##### `ResetFilter` <a name="ResetFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetFilter"></a>

```go
func ResetFilter()
```

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetProcessors` <a name="ResetProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetProcessors"></a>

```go
func ResetProcessors()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.resetTags"></a>

```go
func ResetTags()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.EventPipeline_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.EventPipeline_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.EventPipeline_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.EventPipeline_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a EventPipeline resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the EventPipeline to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing EventPipeline that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the EventPipeline to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filter">Filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isReadOnly">IsReadOnly</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processors">Processors</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList">EventPipelineProcessorsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.descriptionInput">DescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filterInput">FilterInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processorsInput">ProcessorsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tagsInput">TagsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tags">Tags</a></code> | <code>*[]*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Filter`<sup>Required</sup> <a name="Filter" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filter"></a>

```go
func Filter() EventPipelineFilterOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a>

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `IsReadOnly`<sup>Required</sup> <a name="IsReadOnly" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isReadOnly"></a>

```go
func IsReadOnly() IResolvable
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

---

##### `Processors`<sup>Required</sup> <a name="Processors" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processors"></a>

```go
func Processors() EventPipelineProcessorsList
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList">EventPipelineProcessorsList</a>

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.descriptionInput"></a>

```go
func DescriptionInput() *string
```

- *Type:* *string

---

##### `FilterInput`<sup>Optional</sup> <a name="FilterInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.filterInput"></a>

```go
func FilterInput() interface{}
```

- *Type:* interface{}

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ProcessorsInput`<sup>Optional</sup> <a name="ProcessorsInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.processorsInput"></a>

```go
func ProcessorsInput() interface{}
```

- *Type:* interface{}

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tagsInput"></a>

```go
func TagsInput() *[]*string
```

- *Type:* *[]*string

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tags"></a>

```go
func Tags() *[]*string
```

- *Type:* *[]*string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipeline.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### EventPipelineConfig <a name="EventPipelineConfig" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Name: *string,
	Description: *string,
	Filter: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineFilter,
	IsEnabled: interface{},
	Processors: interface{},
	Tags: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.name">Name</a></code> | <code>*string</code> | The name of the event pipeline. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.description">Description</a></code> | <code>*string</code> | A description of the event pipeline. Omit it for no description; an empty string isn't accepted. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.filter">Filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a></code> | The filter that selects which events the pipeline processes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the event pipeline is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.processors">Processors</a></code> | <code>interface{}</code> | The ordered list of processors applied to events that match the pipeline filter. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.tags">Tags</a></code> | <code>*[]*string</code> | A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the event pipeline.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.description"></a>

```go
Description *string
```

- *Type:* *string

A description of the event pipeline. Omit it for no description; an empty string isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#description | EventPipeline#description}

---

##### `Filter`<sup>Optional</sup> <a name="Filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.filter"></a>

```go
Filter EventPipelineFilter
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter">EventPipelineFilter</a>

The filter that selects which events the pipeline processes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the event pipeline is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Processors`<sup>Optional</sup> <a name="Processors" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.processors"></a>

```go
Processors interface{}
```

- *Type:* interface{}

The ordered list of processors applied to events that match the pipeline filter.

Each entry must set exactly one processor type. Omit it for a pipeline without processors; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#processors | EventPipeline#processors}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.eventPipeline.EventPipelineConfig.property.tags"></a>

```go
Tags *[]*string
```

- *Type:* *[]*string

A list of tags associated with the event pipeline. Omit it for no tags; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#tags | EventPipeline#tags}

---

### EventPipelineFilter <a name="EventPipelineFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineFilter {
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.property.query">Query</a></code> | <code>*string</code> | The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilter.property.query"></a>

```go
Query *string
```

- *Type:* *string

The event search query that selects which events the pipeline processes. Omit `filter` instead of setting an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

### EventPipelineProcessors <a name="EventPipelineProcessors" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessors {
	AggregationKeyProcessor: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor,
	ArithmeticProcessor: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsArithmeticProcessor,
	AttributeRemapper: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsAttributeRemapper,
	CategoryProcessor: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsCategoryProcessor,
	DateRemapper: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsDateRemapper,
	GrokParser: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsGrokParser,
	LookupProcessor: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsLookupProcessor,
	ReferenceTableLookupProcessor: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor,
	ServiceRemapper: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsServiceRemapper,
	StatusRemapper: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsStatusRemapper,
	StringBuilderProcessor: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsStringBuilderProcessor,
	VrlProcessor: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsVrlProcessor,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.aggregationKeyProcessor">AggregationKeyProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a></code> | Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.arithmeticProcessor">ArithmeticProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a></code> | Arithmetic processor, which stores the result of a formula over event attributes in a target attribute. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.attributeRemapper">AttributeRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a></code> | Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.categoryProcessor">CategoryProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a></code> | Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.dateRemapper">DateRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a></code> | Date remapper, which defines the event timestamp from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.grokParser">GrokParser</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a></code> | Grok parser, which extracts attributes from a semi-structured text attribute using grok rules. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.lookupProcessor">LookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a></code> | Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.referenceTableLookupProcessor">ReferenceTableLookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a></code> | Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.serviceRemapper">ServiceRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a></code> | Service remapper, which defines the event service from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.statusRemapper">StatusRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a></code> | Status remapper, which defines the event status from one of the source attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.stringBuilderProcessor">StringBuilderProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a></code> | String builder processor, which stores the result of a template over event attributes and raw text in a target attribute. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.vrlProcessor">VrlProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a></code> | VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields. |

---

##### `AggregationKeyProcessor`<sup>Optional</sup> <a name="AggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.aggregationKeyProcessor"></a>

```go
AggregationKeyProcessor EventPipelineProcessorsAggregationKeyProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

Aggregation key processor, which computes the event aggregation key from the values of event attributes and tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#aggregation_key_processor | EventPipeline#aggregation_key_processor}

---

##### `ArithmeticProcessor`<sup>Optional</sup> <a name="ArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.arithmeticProcessor"></a>

```go
ArithmeticProcessor EventPipelineProcessorsArithmeticProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

Arithmetic processor, which stores the result of a formula over event attributes in a target attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#arithmetic_processor | EventPipeline#arithmetic_processor}

---

##### `AttributeRemapper`<sup>Optional</sup> <a name="AttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.attributeRemapper"></a>

```go
AttributeRemapper EventPipelineProcessorsAttributeRemapper
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

Attribute remapper, which remaps one or more source attributes or tags to a target attribute or tag.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#attribute_remapper | EventPipeline#attribute_remapper}

---

##### `CategoryProcessor`<sup>Optional</sup> <a name="CategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.categoryProcessor"></a>

```go
CategoryProcessor EventPipelineProcessorsCategoryProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

Category processor, which assigns a value to the target attribute based on the first category whose filter matches the event.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#category_processor | EventPipeline#category_processor}

---

##### `DateRemapper`<sup>Optional</sup> <a name="DateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.dateRemapper"></a>

```go
DateRemapper EventPipelineProcessorsDateRemapper
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

Date remapper, which defines the event timestamp from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#date_remapper | EventPipeline#date_remapper}

---

##### `GrokParser`<sup>Optional</sup> <a name="GrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.grokParser"></a>

```go
GrokParser EventPipelineProcessorsGrokParser
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

Grok parser, which extracts attributes from a semi-structured text attribute using grok rules.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok_parser | EventPipeline#grok_parser}

---

##### `LookupProcessor`<sup>Optional</sup> <a name="LookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.lookupProcessor"></a>

```go
LookupProcessor EventPipelineProcessorsLookupProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

Lookup processor, which maps the value of a source attribute to a target attribute using a static mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_processor | EventPipeline#lookup_processor}

---

##### `ReferenceTableLookupProcessor`<sup>Optional</sup> <a name="ReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.referenceTableLookupProcessor"></a>

```go
ReferenceTableLookupProcessor EventPipelineProcessorsReferenceTableLookupProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

Reference table lookup processor, which maps the value of a source attribute to a target attribute using a Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#reference_table_lookup_processor | EventPipeline#reference_table_lookup_processor}

---

##### `ServiceRemapper`<sup>Optional</sup> <a name="ServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.serviceRemapper"></a>

```go
ServiceRemapper EventPipelineProcessorsServiceRemapper
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

Service remapper, which defines the event service from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#service_remapper | EventPipeline#service_remapper}

---

##### `StatusRemapper`<sup>Optional</sup> <a name="StatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.statusRemapper"></a>

```go
StatusRemapper EventPipelineProcessorsStatusRemapper
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

Status remapper, which defines the event status from one of the source attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#status_remapper | EventPipeline#status_remapper}

---

##### `StringBuilderProcessor`<sup>Optional</sup> <a name="StringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.stringBuilderProcessor"></a>

```go
StringBuilderProcessor EventPipelineProcessorsStringBuilderProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

String builder processor, which stores the result of a template over event attributes and raw text in a target attribute.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#string_builder_processor | EventPipeline#string_builder_processor}

---

##### `VrlProcessor`<sup>Optional</sup> <a name="VrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessors.property.vrlProcessor"></a>

```go
VrlProcessor EventPipelineProcessorsVrlProcessor
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

VRL processor, which transforms events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program. Available only to organizations that have it enabled; for other organizations, the API rejects pipelines that contain it. The script is compiled when the pipeline is saved, and the API rejects scripts that don't compile or that write to or delete reserved event fields.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#vrl_processor | EventPipeline#vrl_processor}

---

### EventPipelineProcessorsAggregationKeyProcessor <a name="EventPipelineProcessorsAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsAggregationKeyProcessor {
	Sources: *[]*string,
	IsEnabled: interface{},
	Name: *string,
	OverwriteExisting: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.sources">Sources</a></code> | <code>*[]*string</code> | Event attributes and tags whose values are hashed into the aggregation key. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.overwriteExisting">OverwriteExisting</a></code> | <code>interface{}</code> | Whether to replace an aggregation key the event already has. |

---

##### `Sources`<sup>Required</sup> <a name="Sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.sources"></a>

```go
Sources *[]*string
```

- *Type:* *[]*string

Event attributes and tags whose values are hashed into the aggregation key.

Prefix a value with `@` to use an event attribute (for example `@check.name`); any other value is a tag key (for example `host`). Between 1 and 5 sources.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `OverwriteExisting`<sup>Optional</sup> <a name="OverwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor.property.overwriteExisting"></a>

```go
OverwriteExisting interface{}
```

- *Type:* interface{}

Whether to replace an aggregation key the event already has.

If `false`, events that already have an aggregation key are left unchanged. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#overwrite_existing | EventPipeline#overwrite_existing}

---

### EventPipelineProcessorsArithmeticProcessor <a name="EventPipelineProcessorsArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsArithmeticProcessor {
	Expression: *string,
	Target: *string,
	IsEnabled: interface{},
	IsReplaceMissing: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.expression">Expression</a></code> | <code>*string</code> | Arithmetic operation between one or more event attributes. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.target">Target</a></code> | <code>*string</code> | Name of the attribute that contains the result of the arithmetic operation. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isReplaceMissing">IsReplaceMissing</a></code> | <code>interface{}</code> | If `true`, replaces all missing attributes in `expression` with `0`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `Expression`<sup>Required</sup> <a name="Expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.expression"></a>

```go
Expression *string
```

- *Type:* *string

Arithmetic operation between one or more event attributes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#expression | EventPipeline#expression}

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.target"></a>

```go
Target *string
```

- *Type:* *string

Name of the attribute that contains the result of the arithmetic operation.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `IsReplaceMissing`<sup>Optional</sup> <a name="IsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.isReplaceMissing"></a>

```go
IsReplaceMissing interface{}
```

- *Type:* interface{}

If `true`, replaces all missing attributes in `expression` with `0`.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsAttributeRemapper <a name="EventPipelineProcessorsAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsAttributeRemapper {
	Sources: *[]*string,
	Target: *string,
	IsEnabled: interface{},
	Name: *string,
	OverrideOnConflict: interface{},
	PreserveSource: interface{},
	SourceType: *string,
	TargetFormat: *string,
	TargetType: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sources">Sources</a></code> | <code>*[]*string</code> | List of source attributes or tags. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.target">Target</a></code> | <code>*string</code> | Final attribute or tag name to remap the sources to. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.overrideOnConflict">OverrideOnConflict</a></code> | <code>interface{}</code> | Whether to override the target element if it is already set. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.preserveSource">PreserveSource</a></code> | <code>interface{}</code> | Whether to preserve the remapped source element instead of removing it. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sourceType">SourceType</a></code> | <code>*string</code> | Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetFormat">TargetFormat</a></code> | <code>*string</code> | If the `target_type` is `attribute`, try to cast the value to this type. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetType">TargetType</a></code> | <code>*string</code> | Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`. |

---

##### `Sources`<sup>Required</sup> <a name="Sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sources"></a>

```go
Sources *[]*string
```

- *Type:* *[]*string

List of source attributes or tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.target"></a>

```go
Target *string
```

- *Type:* *string

Final attribute or tag name to remap the sources to.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `OverrideOnConflict`<sup>Optional</sup> <a name="OverrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.overrideOnConflict"></a>

```go
OverrideOnConflict interface{}
```

- *Type:* interface{}

Whether to override the target element if it is already set. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#override_on_conflict | EventPipeline#override_on_conflict}

---

##### `PreserveSource`<sup>Optional</sup> <a name="PreserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.preserveSource"></a>

```go
PreserveSource interface{}
```

- *Type:* interface{}

Whether to preserve the remapped source element instead of removing it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#preserve_source | EventPipeline#preserve_source}

---

##### `SourceType`<sup>Optional</sup> <a name="SourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.sourceType"></a>

```go
SourceType *string
```

- *Type:* *string

Defines whether the sources are event `attribute`s or `tag`s. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source_type | EventPipeline#source_type}

---

##### `TargetFormat`<sup>Optional</sup> <a name="TargetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetFormat"></a>

```go
TargetFormat *string
```

- *Type:* *string

If the `target_type` is `attribute`, try to cast the value to this type.

If the cast is not possible, the original type is kept. Must not be set when `target_type` is `tag`. Valid values are `auto`, `string`, `integer`, `double`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_format | EventPipeline#target_format}

---

##### `TargetType`<sup>Optional</sup> <a name="TargetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper.property.targetType"></a>

```go
TargetType *string
```

- *Type:* *string

Defines whether the target is an event `attribute` or `tag`. Defaults to `"attribute"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target_type | EventPipeline#target_type}

---

### EventPipelineProcessorsCategoryProcessor <a name="EventPipelineProcessorsCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsCategoryProcessor {
	Categories: interface{},
	Target: *string,
	IsEnabled: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.categories">Categories</a></code> | <code>interface{}</code> | List of categories, each with a filter and the value to assign to events that match it. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.target">Target</a></code> | <code>*string</code> | Name of the target attribute whose value is defined by the matching category. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `Categories`<sup>Required</sup> <a name="Categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.categories"></a>

```go
Categories interface{}
```

- *Type:* interface{}

List of categories, each with a filter and the value to assign to events that match it.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#categories | EventPipeline#categories}

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.target"></a>

```go
Target *string
```

- *Type:* *string

Name of the target attribute whose value is defined by the matching category.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsCategoryProcessorCategories <a name="EventPipelineProcessorsCategoryProcessorCategories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsCategoryProcessorCategories {
	Filter: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter,
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.filter">Filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a></code> | Filter that selects the events that belong to the category. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.name">Name</a></code> | <code>*string</code> | Value to assign to the target attribute when the category filter matches. |

---

##### `Filter`<sup>Optional</sup> <a name="Filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.filter"></a>

```go
Filter EventPipelineProcessorsCategoryProcessorCategoriesFilter
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

Filter that selects the events that belong to the category.

Omit it for no filter; the API stores an omitted filter as an empty query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#filter | EventPipeline#filter}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategories.property.name"></a>

```go
Name *string
```

- *Type:* *string

Value to assign to the target attribute when the category filter matches.

Omit it for no value; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsCategoryProcessorCategoriesFilter <a name="EventPipelineProcessorsCategoryProcessorCategoriesFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter {
	Query: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.property.query">Query</a></code> | <code>*string</code> | The event search query that selects the events that belong to the category. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter.property.query"></a>

```go
Query *string
```

- *Type:* *string

The event search query that selects the events that belong to the category.

An empty query isn't accepted; omit `filter` instead.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#query | EventPipeline#query}

---

### EventPipelineProcessorsDateRemapper <a name="EventPipelineProcessorsDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsDateRemapper {
	Sources: *[]*string,
	IsEnabled: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.sources">Sources</a></code> | <code>*[]*string</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `Sources`<sup>Required</sup> <a name="Sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.sources"></a>

```go
Sources *[]*string
```

- *Type:* *[]*string

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsGrokParser <a name="EventPipelineProcessorsGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsGrokParser {
	Grok: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.eventPipeline.EventPipelineProcessorsGrokParserGrok,
	IsEnabled: interface{},
	Name: *string,
	Samples: *[]*string,
	Source: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.grok">Grok</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a></code> | The grok rules of the parser. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.samples">Samples</a></code> | <code>*[]*string</code> | List of sample events used to test the grok parser. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.source">Source</a></code> | <code>*string</code> | Name of the event attribute to parse. Defaults to `"message"`. |

---

##### `Grok`<sup>Required</sup> <a name="Grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.grok"></a>

```go
Grok EventPipelineProcessorsGrokParserGrok
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

The grok rules of the parser.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#grok | EventPipeline#grok}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

##### `Samples`<sup>Optional</sup> <a name="Samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.samples"></a>

```go
Samples *[]*string
```

- *Type:* *[]*string

List of sample events used to test the grok parser.

At most 5 samples. Omit it for no samples; an empty list isn't accepted.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#samples | EventPipeline#samples}

---

##### `Source`<sup>Optional</sup> <a name="Source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser.property.source"></a>

```go
Source *string
```

- *Type:* *string

Name of the event attribute to parse. Defaults to `"message"`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

### EventPipelineProcessorsGrokParserGrok <a name="EventPipelineProcessorsGrokParserGrok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsGrokParserGrok {
	MatchRules: *string,
	SupportRules: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.matchRules">MatchRules</a></code> | <code>*string</code> | Match rules for the grok parser, separated by a new line. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.supportRules">SupportRules</a></code> | <code>*string</code> | Support rules for the grok parser, separated by a new line. Defaults to `""`. |

---

##### `MatchRules`<sup>Required</sup> <a name="MatchRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.matchRules"></a>

```go
MatchRules *string
```

- *Type:* *string

Match rules for the grok parser, separated by a new line.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#match_rules | EventPipeline#match_rules}

---

##### `SupportRules`<sup>Optional</sup> <a name="SupportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok.property.supportRules"></a>

```go
SupportRules *string
```

- *Type:* *string

Support rules for the grok parser, separated by a new line. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#support_rules | EventPipeline#support_rules}

---

### EventPipelineProcessorsLookupProcessor <a name="EventPipelineProcessorsLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsLookupProcessor {
	LookupTable: *[]*string,
	Source: *string,
	Target: *string,
	DefaultLookup: *string,
	IsEnabled: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.lookupTable">LookupTable</a></code> | <code>*[]*string</code> | Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.source">Source</a></code> | <code>*string</code> | Source attribute used to perform the lookup. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.target">Target</a></code> | <code>*string</code> | Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.defaultLookup">DefaultLookup</a></code> | <code>*string</code> | Value to set the target attribute to if the source value is not found in the mapping table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `LookupTable`<sup>Required</sup> <a name="LookupTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.lookupTable"></a>

```go
LookupTable *[]*string
```

- *Type:* *[]*string

Mapping table of source values and their associated target values, formatted as `["source_key1,target_value1", "source_key2,target_value2"]`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_table | EventPipeline#lookup_table}

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.source"></a>

```go
Source *string
```

- *Type:* *string

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.target"></a>

```go
Target *string
```

- *Type:* *string

Name of the attribute that contains the corresponding value in the mapping table, or `default_lookup` if the value is not found.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `DefaultLookup`<sup>Optional</sup> <a name="DefaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.defaultLookup"></a>

```go
DefaultLookup *string
```

- *Type:* *string

Value to set the target attribute to if the source value is not found in the mapping table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#default_lookup | EventPipeline#default_lookup}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsReferenceTableLookupProcessor <a name="EventPipelineProcessorsReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsReferenceTableLookupProcessor {
	LookupEnrichmentTable: *string,
	Source: *string,
	Target: *string,
	IsEnabled: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.lookupEnrichmentTable">LookupEnrichmentTable</a></code> | <code>*string</code> | Name of the Reference Table that maps source values to target values. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.source">Source</a></code> | <code>*string</code> | Source attribute used to perform the lookup. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.target">Target</a></code> | <code>*string</code> | Name of the attribute that contains the corresponding value from the Reference Table. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `LookupEnrichmentTable`<sup>Required</sup> <a name="LookupEnrichmentTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.lookupEnrichmentTable"></a>

```go
LookupEnrichmentTable *string
```

- *Type:* *string

Name of the Reference Table that maps source values to target values.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#lookup_enrichment_table | EventPipeline#lookup_enrichment_table}

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.source"></a>

```go
Source *string
```

- *Type:* *string

Source attribute used to perform the lookup.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#source | EventPipeline#source}

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.target"></a>

```go
Target *string
```

- *Type:* *string

Name of the attribute that contains the corresponding value from the Reference Table.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsServiceRemapper <a name="EventPipelineProcessorsServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsServiceRemapper {
	Sources: *[]*string,
	IsEnabled: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.sources">Sources</a></code> | <code>*[]*string</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `Sources`<sup>Required</sup> <a name="Sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.sources"></a>

```go
Sources *[]*string
```

- *Type:* *[]*string

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsStatusRemapper <a name="EventPipelineProcessorsStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsStatusRemapper {
	Sources: *[]*string,
	IsEnabled: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.sources">Sources</a></code> | <code>*[]*string</code> | List of source attributes, in order of precedence. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `Sources`<sup>Required</sup> <a name="Sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.sources"></a>

```go
Sources *[]*string
```

- *Type:* *[]*string

List of source attributes, in order of precedence.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#sources | EventPipeline#sources}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsStringBuilderProcessor <a name="EventPipelineProcessorsStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsStringBuilderProcessor {
	Target: *string,
	Template: *string,
	IsEnabled: interface{},
	IsReplaceMissing: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.target">Target</a></code> | <code>*string</code> | Name of the attribute that contains the result of the template. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.template">Template</a></code> | <code>*string</code> | A formula with one or more attributes and raw text. At most 256 characters. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isReplaceMissing">IsReplaceMissing</a></code> | <code>interface{}</code> | If `true`, replaces all missing attributes in `template` with an empty string. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.target"></a>

```go
Target *string
```

- *Type:* *string

Name of the attribute that contains the result of the template.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#target | EventPipeline#target}

---

##### `Template`<sup>Required</sup> <a name="Template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.template"></a>

```go
Template *string
```

- *Type:* *string

A formula with one or more attributes and raw text. At most 256 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#template | EventPipeline#template}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `IsReplaceMissing`<sup>Optional</sup> <a name="IsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.isReplaceMissing"></a>

```go
IsReplaceMissing interface{}
```

- *Type:* interface{}

If `true`, replaces all missing attributes in `template` with an empty string.

If `false`, skips the operation when an attribute is missing. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_replace_missing | EventPipeline#is_replace_missing}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

### EventPipelineProcessorsVrlProcessor <a name="EventPipelineProcessorsVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

&eventpipeline.EventPipelineProcessorsVrlProcessor {
	Script: *string,
	IsEnabled: interface{},
	Name: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.script">Script</a></code> | <code>*string</code> | The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | Whether the processor is enabled. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.name">Name</a></code> | <code>*string</code> | Name of the processor. |

---

##### `Script`<sup>Required</sup> <a name="Script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.script"></a>

```go
Script *string
```

- *Type:* *string

The VRL program to run against each matching event. At most 9997 bytes. Must contain a non-blank character.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#script | EventPipeline#script}

---

##### `IsEnabled`<sup>Optional</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.isEnabled"></a>

```go
IsEnabled interface{}
```

- *Type:* interface{}

Whether the processor is enabled. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#is_enabled | EventPipeline#is_enabled}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor.property.name"></a>

```go
Name *string
```

- *Type:* *string

Name of the processor.

Omit it for no name; an empty string isn't accepted. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/event_pipeline#name | EventPipeline#name}

---

## Classes <a name="Classes" id="Classes"></a>

### EventPipelineFilterOutputReference <a name="EventPipelineFilterOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineFilterOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineFilterOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.queryInput">QueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.query">Query</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `QueryInput`<sup>Optional</sup> <a name="QueryInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.queryInput"></a>

```go
func QueryInput() *string
```

- *Type:* *string

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.query"></a>

```go
func Query() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsAggregationKeyProcessorOutputReference <a name="EventPipelineProcessorsAggregationKeyProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsAggregationKeyProcessorOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsAggregationKeyProcessorOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetOverwriteExisting">ResetOverwriteExisting</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetOverwriteExisting` <a name="ResetOverwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.resetOverwriteExisting"></a>

```go
func ResetOverwriteExisting()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExistingInput">OverwriteExistingInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sourcesInput">SourcesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExisting">OverwriteExisting</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sources">Sources</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `OverwriteExistingInput`<sup>Optional</sup> <a name="OverwriteExistingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExistingInput"></a>

```go
func OverwriteExistingInput() interface{}
```

- *Type:* interface{}

---

##### `SourcesInput`<sup>Optional</sup> <a name="SourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sourcesInput"></a>

```go
func SourcesInput() *[]*string
```

- *Type:* *[]*string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `OverwriteExisting`<sup>Required</sup> <a name="OverwriteExisting" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.overwriteExisting"></a>

```go
func OverwriteExisting() interface{}
```

- *Type:* interface{}

---

##### `Sources`<sup>Required</sup> <a name="Sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.sources"></a>

```go
func Sources() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsArithmeticProcessorOutputReference <a name="EventPipelineProcessorsArithmeticProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsArithmeticProcessorOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsArithmeticProcessorOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsReplaceMissing">ResetIsReplaceMissing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetIsReplaceMissing` <a name="ResetIsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetIsReplaceMissing"></a>

```go
func ResetIsReplaceMissing()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expressionInput">ExpressionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissingInput">IsReplaceMissingInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.targetInput">TargetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expression">Expression</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissing">IsReplaceMissing</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.target">Target</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ExpressionInput`<sup>Optional</sup> <a name="ExpressionInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expressionInput"></a>

```go
func ExpressionInput() *string
```

- *Type:* *string

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `IsReplaceMissingInput`<sup>Optional</sup> <a name="IsReplaceMissingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissingInput"></a>

```go
func IsReplaceMissingInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `TargetInput`<sup>Optional</sup> <a name="TargetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.targetInput"></a>

```go
func TargetInput() *string
```

- *Type:* *string

---

##### `Expression`<sup>Required</sup> <a name="Expression" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.expression"></a>

```go
func Expression() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `IsReplaceMissing`<sup>Required</sup> <a name="IsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.isReplaceMissing"></a>

```go
func IsReplaceMissing() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.target"></a>

```go
func Target() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsAttributeRemapperOutputReference <a name="EventPipelineProcessorsAttributeRemapperOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsAttributeRemapperOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsAttributeRemapperOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetOverrideOnConflict">ResetOverrideOnConflict</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetPreserveSource">ResetPreserveSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetSourceType">ResetSourceType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetFormat">ResetTargetFormat</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetType">ResetTargetType</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetOverrideOnConflict` <a name="ResetOverrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetOverrideOnConflict"></a>

```go
func ResetOverrideOnConflict()
```

##### `ResetPreserveSource` <a name="ResetPreserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetPreserveSource"></a>

```go
func ResetPreserveSource()
```

##### `ResetSourceType` <a name="ResetSourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetSourceType"></a>

```go
func ResetSourceType()
```

##### `ResetTargetFormat` <a name="ResetTargetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetFormat"></a>

```go
func ResetTargetFormat()
```

##### `ResetTargetType` <a name="ResetTargetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.resetTargetType"></a>

```go
func ResetTargetType()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflictInput">OverrideOnConflictInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSourceInput">PreserveSourceInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourcesInput">SourcesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceTypeInput">SourceTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormatInput">TargetFormatInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetInput">TargetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetTypeInput">TargetTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflict">OverrideOnConflict</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSource">PreserveSource</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sources">Sources</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceType">SourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.target">Target</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormat">TargetFormat</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetType">TargetType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `OverrideOnConflictInput`<sup>Optional</sup> <a name="OverrideOnConflictInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflictInput"></a>

```go
func OverrideOnConflictInput() interface{}
```

- *Type:* interface{}

---

##### `PreserveSourceInput`<sup>Optional</sup> <a name="PreserveSourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSourceInput"></a>

```go
func PreserveSourceInput() interface{}
```

- *Type:* interface{}

---

##### `SourcesInput`<sup>Optional</sup> <a name="SourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourcesInput"></a>

```go
func SourcesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SourceTypeInput`<sup>Optional</sup> <a name="SourceTypeInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceTypeInput"></a>

```go
func SourceTypeInput() *string
```

- *Type:* *string

---

##### `TargetFormatInput`<sup>Optional</sup> <a name="TargetFormatInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormatInput"></a>

```go
func TargetFormatInput() *string
```

- *Type:* *string

---

##### `TargetInput`<sup>Optional</sup> <a name="TargetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetInput"></a>

```go
func TargetInput() *string
```

- *Type:* *string

---

##### `TargetTypeInput`<sup>Optional</sup> <a name="TargetTypeInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetTypeInput"></a>

```go
func TargetTypeInput() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `OverrideOnConflict`<sup>Required</sup> <a name="OverrideOnConflict" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.overrideOnConflict"></a>

```go
func OverrideOnConflict() interface{}
```

- *Type:* interface{}

---

##### `PreserveSource`<sup>Required</sup> <a name="PreserveSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.preserveSource"></a>

```go
func PreserveSource() interface{}
```

- *Type:* interface{}

---

##### `Sources`<sup>Required</sup> <a name="Sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sources"></a>

```go
func Sources() *[]*string
```

- *Type:* *[]*string

---

##### `SourceType`<sup>Required</sup> <a name="SourceType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.sourceType"></a>

```go
func SourceType() *string
```

- *Type:* *string

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.target"></a>

```go
func Target() *string
```

- *Type:* *string

---

##### `TargetFormat`<sup>Required</sup> <a name="TargetFormat" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetFormat"></a>

```go
func TargetFormat() *string
```

- *Type:* *string

---

##### `TargetType`<sup>Required</sup> <a name="TargetType" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.targetType"></a>

```go
func TargetType() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsCategoryProcessorCategoriesList <a name="EventPipelineProcessorsCategoryProcessorCategoriesList" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsCategoryProcessorCategoriesList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) EventPipelineProcessorsCategoryProcessorCategoriesList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get"></a>

```go
func Get(index *f64) EventPipelineProcessorsCategoryProcessorCategoriesOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsCategoryProcessorCategoriesOutputReference <a name="EventPipelineProcessorsCategoryProcessorCategoriesOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsCategoryProcessorCategoriesOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) EventPipelineProcessorsCategoryProcessorCategoriesOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter">PutFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetFilter">ResetFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutFilter` <a name="PutFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter"></a>

```go
func PutFilter(value EventPipelineProcessorsCategoryProcessorCategoriesFilter)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.putFilter.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesFilter">EventPipelineProcessorsCategoryProcessorCategoriesFilter</a>

---

##### `ResetFilter` <a name="ResetFilter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetFilter"></a>

```go
func ResetFilter()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filter">Filter</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filterInput">FilterInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Filter`<sup>Required</sup> <a name="Filter" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filter"></a>

```go
func Filter() EventPipelineFilterOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineFilterOutputReference">EventPipelineFilterOutputReference</a>

---

##### `FilterInput`<sup>Optional</sup> <a name="FilterInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.filterInput"></a>

```go
func FilterInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsCategoryProcessorOutputReference <a name="EventPipelineProcessorsCategoryProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsCategoryProcessorOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsCategoryProcessorOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories">PutCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCategories` <a name="PutCategories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories"></a>

```go
func PutCategories(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.putCategories.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categories">Categories</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList">EventPipelineProcessorsCategoryProcessorCategoriesList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categoriesInput">CategoriesInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.targetInput">TargetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.target">Target</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Categories`<sup>Required</sup> <a name="Categories" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categories"></a>

```go
func Categories() EventPipelineProcessorsCategoryProcessorCategoriesList
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorCategoriesList">EventPipelineProcessorsCategoryProcessorCategoriesList</a>

---

##### `CategoriesInput`<sup>Optional</sup> <a name="CategoriesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.categoriesInput"></a>

```go
func CategoriesInput() interface{}
```

- *Type:* interface{}

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `TargetInput`<sup>Optional</sup> <a name="TargetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.targetInput"></a>

```go
func TargetInput() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.target"></a>

```go
func Target() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsDateRemapperOutputReference <a name="EventPipelineProcessorsDateRemapperOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsDateRemapperOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsDateRemapperOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sourcesInput">SourcesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sources">Sources</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SourcesInput`<sup>Optional</sup> <a name="SourcesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sourcesInput"></a>

```go
func SourcesInput() *[]*string
```

- *Type:* *[]*string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Sources`<sup>Required</sup> <a name="Sources" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.sources"></a>

```go
func Sources() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsGrokParserGrokOutputReference <a name="EventPipelineProcessorsGrokParserGrokOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsGrokParserGrokOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsGrokParserGrokOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resetSupportRules">ResetSupportRules</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetSupportRules` <a name="ResetSupportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.resetSupportRules"></a>

```go
func ResetSupportRules()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRulesInput">MatchRulesInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRulesInput">SupportRulesInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRules">MatchRules</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRules">SupportRules</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MatchRulesInput`<sup>Optional</sup> <a name="MatchRulesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRulesInput"></a>

```go
func MatchRulesInput() *string
```

- *Type:* *string

---

##### `SupportRulesInput`<sup>Optional</sup> <a name="SupportRulesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRulesInput"></a>

```go
func SupportRulesInput() *string
```

- *Type:* *string

---

##### `MatchRules`<sup>Required</sup> <a name="MatchRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.matchRules"></a>

```go
func MatchRules() *string
```

- *Type:* *string

---

##### `SupportRules`<sup>Required</sup> <a name="SupportRules" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.supportRules"></a>

```go
func SupportRules() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsGrokParserOutputReference <a name="EventPipelineProcessorsGrokParserOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsGrokParserOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsGrokParserOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok">PutGrok</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSamples">ResetSamples</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSource">ResetSource</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutGrok` <a name="PutGrok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok"></a>

```go
func PutGrok(value EventPipelineProcessorsGrokParserGrok)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.putGrok.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrok">EventPipelineProcessorsGrokParserGrok</a>

---

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetName"></a>

```go
func ResetName()
```

##### `ResetSamples` <a name="ResetSamples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSamples"></a>

```go
func ResetSamples()
```

##### `ResetSource` <a name="ResetSource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.resetSource"></a>

```go
func ResetSource()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grok">Grok</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference">EventPipelineProcessorsGrokParserGrokOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grokInput">GrokInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samplesInput">SamplesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.sourceInput">SourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samples">Samples</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.source">Source</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Grok`<sup>Required</sup> <a name="Grok" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grok"></a>

```go
func Grok() EventPipelineProcessorsGrokParserGrokOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserGrokOutputReference">EventPipelineProcessorsGrokParserGrokOutputReference</a>

---

##### `GrokInput`<sup>Optional</sup> <a name="GrokInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.grokInput"></a>

```go
func GrokInput() interface{}
```

- *Type:* interface{}

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SamplesInput`<sup>Optional</sup> <a name="SamplesInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samplesInput"></a>

```go
func SamplesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SourceInput`<sup>Optional</sup> <a name="SourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.sourceInput"></a>

```go
func SourceInput() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Samples`<sup>Required</sup> <a name="Samples" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.samples"></a>

```go
func Samples() *[]*string
```

- *Type:* *[]*string

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.source"></a>

```go
func Source() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsList <a name="EventPipelineProcessorsList" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) EventPipelineProcessorsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get"></a>

```go
func Get(index *f64) EventPipelineProcessorsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsLookupProcessorOutputReference <a name="EventPipelineProcessorsLookupProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsLookupProcessorOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsLookupProcessorOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetDefaultLookup">ResetDefaultLookup</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDefaultLookup` <a name="ResetDefaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetDefaultLookup"></a>

```go
func ResetDefaultLookup()
```

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookupInput">DefaultLookupInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTableInput">LookupTableInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.sourceInput">SourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.targetInput">TargetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookup">DefaultLookup</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTable">LookupTable</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.source">Source</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.target">Target</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DefaultLookupInput`<sup>Optional</sup> <a name="DefaultLookupInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookupInput"></a>

```go
func DefaultLookupInput() *string
```

- *Type:* *string

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `LookupTableInput`<sup>Optional</sup> <a name="LookupTableInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTableInput"></a>

```go
func LookupTableInput() *[]*string
```

- *Type:* *[]*string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SourceInput`<sup>Optional</sup> <a name="SourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.sourceInput"></a>

```go
func SourceInput() *string
```

- *Type:* *string

---

##### `TargetInput`<sup>Optional</sup> <a name="TargetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.targetInput"></a>

```go
func TargetInput() *string
```

- *Type:* *string

---

##### `DefaultLookup`<sup>Required</sup> <a name="DefaultLookup" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.defaultLookup"></a>

```go
func DefaultLookup() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `LookupTable`<sup>Required</sup> <a name="LookupTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.lookupTable"></a>

```go
func LookupTable() *[]*string
```

- *Type:* *[]*string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.source"></a>

```go
func Source() *string
```

- *Type:* *string

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.target"></a>

```go
func Target() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsOutputReference <a name="EventPipelineProcessorsOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) EventPipelineProcessorsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor">PutAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor">PutArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper">PutAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor">PutCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper">PutDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser">PutGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor">PutLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor">PutReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper">PutServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper">PutStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor">PutStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor">PutVrlProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAggregationKeyProcessor">ResetAggregationKeyProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetArithmeticProcessor">ResetArithmeticProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAttributeRemapper">ResetAttributeRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetCategoryProcessor">ResetCategoryProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetDateRemapper">ResetDateRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetGrokParser">ResetGrokParser</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetLookupProcessor">ResetLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetReferenceTableLookupProcessor">ResetReferenceTableLookupProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetServiceRemapper">ResetServiceRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStatusRemapper">ResetStatusRemapper</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStringBuilderProcessor">ResetStringBuilderProcessor</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetVrlProcessor">ResetVrlProcessor</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAggregationKeyProcessor` <a name="PutAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor"></a>

```go
func PutAggregationKeyProcessor(value EventPipelineProcessorsAggregationKeyProcessor)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAggregationKeyProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessor">EventPipelineProcessorsAggregationKeyProcessor</a>

---

##### `PutArithmeticProcessor` <a name="PutArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor"></a>

```go
func PutArithmeticProcessor(value EventPipelineProcessorsArithmeticProcessor)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putArithmeticProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessor">EventPipelineProcessorsArithmeticProcessor</a>

---

##### `PutAttributeRemapper` <a name="PutAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper"></a>

```go
func PutAttributeRemapper(value EventPipelineProcessorsAttributeRemapper)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putAttributeRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapper">EventPipelineProcessorsAttributeRemapper</a>

---

##### `PutCategoryProcessor` <a name="PutCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor"></a>

```go
func PutCategoryProcessor(value EventPipelineProcessorsCategoryProcessor)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putCategoryProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessor">EventPipelineProcessorsCategoryProcessor</a>

---

##### `PutDateRemapper` <a name="PutDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper"></a>

```go
func PutDateRemapper(value EventPipelineProcessorsDateRemapper)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putDateRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapper">EventPipelineProcessorsDateRemapper</a>

---

##### `PutGrokParser` <a name="PutGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser"></a>

```go
func PutGrokParser(value EventPipelineProcessorsGrokParser)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putGrokParser.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParser">EventPipelineProcessorsGrokParser</a>

---

##### `PutLookupProcessor` <a name="PutLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor"></a>

```go
func PutLookupProcessor(value EventPipelineProcessorsLookupProcessor)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putLookupProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessor">EventPipelineProcessorsLookupProcessor</a>

---

##### `PutReferenceTableLookupProcessor` <a name="PutReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor"></a>

```go
func PutReferenceTableLookupProcessor(value EventPipelineProcessorsReferenceTableLookupProcessor)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putReferenceTableLookupProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessor">EventPipelineProcessorsReferenceTableLookupProcessor</a>

---

##### `PutServiceRemapper` <a name="PutServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper"></a>

```go
func PutServiceRemapper(value EventPipelineProcessorsServiceRemapper)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putServiceRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsServiceRemapper">EventPipelineProcessorsServiceRemapper</a>

---

##### `PutStatusRemapper` <a name="PutStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper"></a>

```go
func PutStatusRemapper(value EventPipelineProcessorsStatusRemapper)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStatusRemapper.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStatusRemapper">EventPipelineProcessorsStatusRemapper</a>

---

##### `PutStringBuilderProcessor` <a name="PutStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor"></a>

```go
func PutStringBuilderProcessor(value EventPipelineProcessorsStringBuilderProcessor)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putStringBuilderProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessor">EventPipelineProcessorsStringBuilderProcessor</a>

---

##### `PutVrlProcessor` <a name="PutVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor"></a>

```go
func PutVrlProcessor(value EventPipelineProcessorsVrlProcessor)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.putVrlProcessor.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessor">EventPipelineProcessorsVrlProcessor</a>

---

##### `ResetAggregationKeyProcessor` <a name="ResetAggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAggregationKeyProcessor"></a>

```go
func ResetAggregationKeyProcessor()
```

##### `ResetArithmeticProcessor` <a name="ResetArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetArithmeticProcessor"></a>

```go
func ResetArithmeticProcessor()
```

##### `ResetAttributeRemapper` <a name="ResetAttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetAttributeRemapper"></a>

```go
func ResetAttributeRemapper()
```

##### `ResetCategoryProcessor` <a name="ResetCategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetCategoryProcessor"></a>

```go
func ResetCategoryProcessor()
```

##### `ResetDateRemapper` <a name="ResetDateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetDateRemapper"></a>

```go
func ResetDateRemapper()
```

##### `ResetGrokParser` <a name="ResetGrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetGrokParser"></a>

```go
func ResetGrokParser()
```

##### `ResetLookupProcessor` <a name="ResetLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetLookupProcessor"></a>

```go
func ResetLookupProcessor()
```

##### `ResetReferenceTableLookupProcessor` <a name="ResetReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetReferenceTableLookupProcessor"></a>

```go
func ResetReferenceTableLookupProcessor()
```

##### `ResetServiceRemapper` <a name="ResetServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetServiceRemapper"></a>

```go
func ResetServiceRemapper()
```

##### `ResetStatusRemapper` <a name="ResetStatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStatusRemapper"></a>

```go
func ResetStatusRemapper()
```

##### `ResetStringBuilderProcessor` <a name="ResetStringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetStringBuilderProcessor"></a>

```go
func ResetStringBuilderProcessor()
```

##### `ResetVrlProcessor` <a name="ResetVrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.resetVrlProcessor"></a>

```go
func ResetVrlProcessor()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessor">AggregationKeyProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference">EventPipelineProcessorsAggregationKeyProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessor">ArithmeticProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference">EventPipelineProcessorsArithmeticProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapper">AttributeRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference">EventPipelineProcessorsAttributeRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessor">CategoryProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference">EventPipelineProcessorsCategoryProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapper">DateRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParser">GrokParser</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference">EventPipelineProcessorsGrokParserOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessor">LookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference">EventPipelineProcessorsLookupProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessor">ReferenceTableLookupProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference">EventPipelineProcessorsReferenceTableLookupProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapper">ServiceRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapper">StatusRemapper</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessor">StringBuilderProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference">EventPipelineProcessorsStringBuilderProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessor">VrlProcessor</a></code> | <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference">EventPipelineProcessorsVrlProcessorOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessorInput">AggregationKeyProcessorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessorInput">ArithmeticProcessorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapperInput">AttributeRemapperInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessorInput">CategoryProcessorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapperInput">DateRemapperInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParserInput">GrokParserInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessorInput">LookupProcessorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessorInput">ReferenceTableLookupProcessorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapperInput">ServiceRemapperInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapperInput">StatusRemapperInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessorInput">StringBuilderProcessorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessorInput">VrlProcessorInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `AggregationKeyProcessor`<sup>Required</sup> <a name="AggregationKeyProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessor"></a>

```go
func AggregationKeyProcessor() EventPipelineProcessorsAggregationKeyProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAggregationKeyProcessorOutputReference">EventPipelineProcessorsAggregationKeyProcessorOutputReference</a>

---

##### `ArithmeticProcessor`<sup>Required</sup> <a name="ArithmeticProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessor"></a>

```go
func ArithmeticProcessor() EventPipelineProcessorsArithmeticProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsArithmeticProcessorOutputReference">EventPipelineProcessorsArithmeticProcessorOutputReference</a>

---

##### `AttributeRemapper`<sup>Required</sup> <a name="AttributeRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapper"></a>

```go
func AttributeRemapper() EventPipelineProcessorsAttributeRemapperOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsAttributeRemapperOutputReference">EventPipelineProcessorsAttributeRemapperOutputReference</a>

---

##### `CategoryProcessor`<sup>Required</sup> <a name="CategoryProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessor"></a>

```go
func CategoryProcessor() EventPipelineProcessorsCategoryProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsCategoryProcessorOutputReference">EventPipelineProcessorsCategoryProcessorOutputReference</a>

---

##### `DateRemapper`<sup>Required</sup> <a name="DateRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapper"></a>

```go
func DateRemapper() EventPipelineProcessorsDateRemapperOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `GrokParser`<sup>Required</sup> <a name="GrokParser" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParser"></a>

```go
func GrokParser() EventPipelineProcessorsGrokParserOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsGrokParserOutputReference">EventPipelineProcessorsGrokParserOutputReference</a>

---

##### `LookupProcessor`<sup>Required</sup> <a name="LookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessor"></a>

```go
func LookupProcessor() EventPipelineProcessorsLookupProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsLookupProcessorOutputReference">EventPipelineProcessorsLookupProcessorOutputReference</a>

---

##### `ReferenceTableLookupProcessor`<sup>Required</sup> <a name="ReferenceTableLookupProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessor"></a>

```go
func ReferenceTableLookupProcessor() EventPipelineProcessorsReferenceTableLookupProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference">EventPipelineProcessorsReferenceTableLookupProcessorOutputReference</a>

---

##### `ServiceRemapper`<sup>Required</sup> <a name="ServiceRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapper"></a>

```go
func ServiceRemapper() EventPipelineProcessorsDateRemapperOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `StatusRemapper`<sup>Required</sup> <a name="StatusRemapper" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapper"></a>

```go
func StatusRemapper() EventPipelineProcessorsDateRemapperOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsDateRemapperOutputReference">EventPipelineProcessorsDateRemapperOutputReference</a>

---

##### `StringBuilderProcessor`<sup>Required</sup> <a name="StringBuilderProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessor"></a>

```go
func StringBuilderProcessor() EventPipelineProcessorsStringBuilderProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference">EventPipelineProcessorsStringBuilderProcessorOutputReference</a>

---

##### `VrlProcessor`<sup>Required</sup> <a name="VrlProcessor" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessor"></a>

```go
func VrlProcessor() EventPipelineProcessorsVrlProcessorOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference">EventPipelineProcessorsVrlProcessorOutputReference</a>

---

##### `AggregationKeyProcessorInput`<sup>Optional</sup> <a name="AggregationKeyProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.aggregationKeyProcessorInput"></a>

```go
func AggregationKeyProcessorInput() interface{}
```

- *Type:* interface{}

---

##### `ArithmeticProcessorInput`<sup>Optional</sup> <a name="ArithmeticProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.arithmeticProcessorInput"></a>

```go
func ArithmeticProcessorInput() interface{}
```

- *Type:* interface{}

---

##### `AttributeRemapperInput`<sup>Optional</sup> <a name="AttributeRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.attributeRemapperInput"></a>

```go
func AttributeRemapperInput() interface{}
```

- *Type:* interface{}

---

##### `CategoryProcessorInput`<sup>Optional</sup> <a name="CategoryProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.categoryProcessorInput"></a>

```go
func CategoryProcessorInput() interface{}
```

- *Type:* interface{}

---

##### `DateRemapperInput`<sup>Optional</sup> <a name="DateRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.dateRemapperInput"></a>

```go
func DateRemapperInput() interface{}
```

- *Type:* interface{}

---

##### `GrokParserInput`<sup>Optional</sup> <a name="GrokParserInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.grokParserInput"></a>

```go
func GrokParserInput() interface{}
```

- *Type:* interface{}

---

##### `LookupProcessorInput`<sup>Optional</sup> <a name="LookupProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.lookupProcessorInput"></a>

```go
func LookupProcessorInput() interface{}
```

- *Type:* interface{}

---

##### `ReferenceTableLookupProcessorInput`<sup>Optional</sup> <a name="ReferenceTableLookupProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.referenceTableLookupProcessorInput"></a>

```go
func ReferenceTableLookupProcessorInput() interface{}
```

- *Type:* interface{}

---

##### `ServiceRemapperInput`<sup>Optional</sup> <a name="ServiceRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.serviceRemapperInput"></a>

```go
func ServiceRemapperInput() interface{}
```

- *Type:* interface{}

---

##### `StatusRemapperInput`<sup>Optional</sup> <a name="StatusRemapperInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.statusRemapperInput"></a>

```go
func StatusRemapperInput() interface{}
```

- *Type:* interface{}

---

##### `StringBuilderProcessorInput`<sup>Optional</sup> <a name="StringBuilderProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.stringBuilderProcessorInput"></a>

```go
func StringBuilderProcessorInput() interface{}
```

- *Type:* interface{}

---

##### `VrlProcessorInput`<sup>Optional</sup> <a name="VrlProcessorInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.vrlProcessorInput"></a>

```go
func VrlProcessorInput() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsReferenceTableLookupProcessorOutputReference <a name="EventPipelineProcessorsReferenceTableLookupProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsReferenceTableLookupProcessorOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsReferenceTableLookupProcessorOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTableInput">LookupEnrichmentTableInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.sourceInput">SourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.targetInput">TargetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTable">LookupEnrichmentTable</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.source">Source</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.target">Target</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `LookupEnrichmentTableInput`<sup>Optional</sup> <a name="LookupEnrichmentTableInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTableInput"></a>

```go
func LookupEnrichmentTableInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SourceInput`<sup>Optional</sup> <a name="SourceInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.sourceInput"></a>

```go
func SourceInput() *string
```

- *Type:* *string

---

##### `TargetInput`<sup>Optional</sup> <a name="TargetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.targetInput"></a>

```go
func TargetInput() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `LookupEnrichmentTable`<sup>Required</sup> <a name="LookupEnrichmentTable" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.lookupEnrichmentTable"></a>

```go
func LookupEnrichmentTable() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Source`<sup>Required</sup> <a name="Source" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.source"></a>

```go
func Source() *string
```

- *Type:* *string

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.target"></a>

```go
func Target() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsReferenceTableLookupProcessorOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsStringBuilderProcessorOutputReference <a name="EventPipelineProcessorsStringBuilderProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsStringBuilderProcessorOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsStringBuilderProcessorOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsReplaceMissing">ResetIsReplaceMissing</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetIsReplaceMissing` <a name="ResetIsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetIsReplaceMissing"></a>

```go
func ResetIsReplaceMissing()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissingInput">IsReplaceMissingInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.targetInput">TargetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.templateInput">TemplateInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissing">IsReplaceMissing</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.target">Target</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.template">Template</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `IsReplaceMissingInput`<sup>Optional</sup> <a name="IsReplaceMissingInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissingInput"></a>

```go
func IsReplaceMissingInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `TargetInput`<sup>Optional</sup> <a name="TargetInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.targetInput"></a>

```go
func TargetInput() *string
```

- *Type:* *string

---

##### `TemplateInput`<sup>Optional</sup> <a name="TemplateInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.templateInput"></a>

```go
func TemplateInput() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `IsReplaceMissing`<sup>Required</sup> <a name="IsReplaceMissing" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.isReplaceMissing"></a>

```go
func IsReplaceMissing() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Target`<sup>Required</sup> <a name="Target" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.target"></a>

```go
func Target() *string
```

- *Type:* *string

---

##### `Template`<sup>Required</sup> <a name="Template" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.template"></a>

```go
func Template() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsStringBuilderProcessorOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### EventPipelineProcessorsVrlProcessorOutputReference <a name="EventPipelineProcessorsVrlProcessorOutputReference" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/eventpipeline"

eventpipeline.NewEventPipelineProcessorsVrlProcessorOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) EventPipelineProcessorsVrlProcessorOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetIsEnabled">ResetIsEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetName">ResetName</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIsEnabled` <a name="ResetIsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetIsEnabled"></a>

```go
func ResetIsEnabled()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.resetName"></a>

```go
func ResetName()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabledInput">IsEnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.scriptInput">ScriptInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabled">IsEnabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.script">Script</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IsEnabledInput`<sup>Optional</sup> <a name="IsEnabledInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabledInput"></a>

```go
func IsEnabledInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ScriptInput`<sup>Optional</sup> <a name="ScriptInput" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.scriptInput"></a>

```go
func ScriptInput() *string
```

- *Type:* *string

---

##### `IsEnabled`<sup>Required</sup> <a name="IsEnabled" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.isEnabled"></a>

```go
func IsEnabled() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Script`<sup>Required</sup> <a name="Script" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.script"></a>

```go
func Script() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.eventPipeline.EventPipelineProcessorsVrlProcessorOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



