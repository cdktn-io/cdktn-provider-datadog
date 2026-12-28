# `telemetryQuota` Submodule <a name="`telemetryQuota` Submodule" id="@cdktn/provider-datadog.telemetryQuota"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### TelemetryQuota <a name="TelemetryQuota" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota | datadog_telemetry_quota}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

telemetryquota.NewTelemetryQuota(scope Construct, id *string, config TelemetryQuotaConfig) TelemetryQuota
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig">TelemetryQuotaConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig">TelemetryQuotaConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds">PutNotificationThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetDroppingThreshold">ResetDroppingThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetEnabled">ResetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetNotificationThresholds">ResetNotificationThresholds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingRate">ResetSamplingRate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingThreshold">ResetSamplingThreshold</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutNotificationThresholds` <a name="PutNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds"></a>

```go
func PutNotificationThresholds(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.putNotificationThresholds.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetDroppingThreshold` <a name="ResetDroppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetDroppingThreshold"></a>

```go
func ResetDroppingThreshold()
```

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetEnabled"></a>

```go
func ResetEnabled()
```

##### `ResetNotificationThresholds` <a name="ResetNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetNotificationThresholds"></a>

```go
func ResetNotificationThresholds()
```

##### `ResetSamplingRate` <a name="ResetSamplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingRate"></a>

```go
func ResetSamplingRate()
```

##### `ResetSamplingThreshold` <a name="ResetSamplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.resetSamplingThreshold"></a>

```go
func ResetSamplingThreshold()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a TelemetryQuota resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

telemetryquota.TelemetryQuota_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

telemetryquota.TelemetryQuota_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

telemetryquota.TelemetryQuota_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

telemetryquota.TelemetryQuota_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a TelemetryQuota resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the TelemetryQuota to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing TelemetryQuota that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the TelemetryQuota to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdBy">CreatedBy</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholds">NotificationThresholds</a></code> | <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList">TelemetryQuotaNotificationThresholdsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThresholdInput">DroppingThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularityInput">GranularityInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limitInput">LimitInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholdsInput">NotificationThresholdsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.originInput">OriginInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRateInput">SamplingRateInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThresholdInput">SamplingThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThreshold">DroppingThreshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularity">Granularity</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limit">Limit</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.origin">Origin</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThreshold">SamplingThreshold</a></code> | <code>*f64</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `CreatedBy`<sup>Required</sup> <a name="CreatedBy" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.createdBy"></a>

```go
func CreatedBy() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `NotificationThresholds`<sup>Required</sup> <a name="NotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholds"></a>

```go
func NotificationThresholds() TelemetryQuotaNotificationThresholdsList
```

- *Type:* <a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList">TelemetryQuotaNotificationThresholdsList</a>

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `DroppingThresholdInput`<sup>Optional</sup> <a name="DroppingThresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThresholdInput"></a>

```go
func DroppingThresholdInput() *f64
```

- *Type:* *f64

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `GranularityInput`<sup>Optional</sup> <a name="GranularityInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularityInput"></a>

```go
func GranularityInput() *string
```

- *Type:* *string

---

##### `LimitInput`<sup>Optional</sup> <a name="LimitInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limitInput"></a>

```go
func LimitInput() *f64
```

- *Type:* *f64

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `NotificationThresholdsInput`<sup>Optional</sup> <a name="NotificationThresholdsInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.notificationThresholdsInput"></a>

```go
func NotificationThresholdsInput() interface{}
```

- *Type:* interface{}

---

##### `OriginInput`<sup>Optional</sup> <a name="OriginInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.originInput"></a>

```go
func OriginInput() *string
```

- *Type:* *string

---

##### `SamplingRateInput`<sup>Optional</sup> <a name="SamplingRateInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRateInput"></a>

```go
func SamplingRateInput() *f64
```

- *Type:* *f64

---

##### `SamplingThresholdInput`<sup>Optional</sup> <a name="SamplingThresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThresholdInput"></a>

```go
func SamplingThresholdInput() *f64
```

- *Type:* *f64

---

##### `DroppingThreshold`<sup>Required</sup> <a name="DroppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.droppingThreshold"></a>

```go
func DroppingThreshold() *f64
```

- *Type:* *f64

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `Granularity`<sup>Required</sup> <a name="Granularity" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.granularity"></a>

```go
func Granularity() *string
```

- *Type:* *string

---

##### `Limit`<sup>Required</sup> <a name="Limit" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.limit"></a>

```go
func Limit() *f64
```

- *Type:* *f64

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Origin`<sup>Required</sup> <a name="Origin" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.origin"></a>

```go
func Origin() *string
```

- *Type:* *string

---

##### `SamplingRate`<sup>Required</sup> <a name="SamplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingRate"></a>

```go
func SamplingRate() *f64
```

- *Type:* *f64

---

##### `SamplingThreshold`<sup>Required</sup> <a name="SamplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.samplingThreshold"></a>

```go
func SamplingThreshold() *f64
```

- *Type:* *f64

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuota.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### TelemetryQuotaConfig <a name="TelemetryQuotaConfig" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

&telemetryquota.TelemetryQuotaConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Granularity: *string,
	Limit: *f64,
	Name: *string,
	Origin: *string,
	DroppingThreshold: *f64,
	Enabled: interface{},
	NotificationThresholds: interface{},
	SamplingRate: *f64,
	SamplingThreshold: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.granularity">Granularity</a></code> | <code>*string</code> | The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.limit">Limit</a></code> | <code>*f64</code> | The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.name">Name</a></code> | <code>*string</code> | The name of the quota. At most 200 characters. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.origin">Origin</a></code> | <code>*string</code> | The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.droppingThreshold">DroppingThreshold</a></code> | <code>*f64</code> | The percentage of the limit above which all events are dropped. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether the quota is enforced. Defaults to `true`. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.notificationThresholds">NotificationThresholds</a></code> | <code>interface{}</code> | The usage percentages at which notifications are sent, and the targets that receive them. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingRate">SamplingRate</a></code> | <code>*f64</code> | The percentage of events to keep while the quota is sampling. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingThreshold">SamplingThreshold</a></code> | <code>*f64</code> | The percentage of the limit above which events are sampled. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Granularity`<sup>Required</sup> <a name="Granularity" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.granularity"></a>

```go
Granularity *string
```

- *Type:* *string

The length of the quota window. Changing this value replaces the quota. Valid values are `daily`, `monthly`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#granularity | TelemetryQuota#granularity}

---

##### `Limit`<sup>Required</sup> <a name="Limit" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.limit"></a>

```go
Limit *f64
```

- *Type:* *f64

The maximum number of events allowed in each quota window. Value must be between 1 and 1000000000000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#limit | TelemetryQuota#limit}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The name of the quota. At most 200 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#name | TelemetryQuota#name}

---

##### `Origin`<sup>Required</sup> <a name="Origin" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.origin"></a>

```go
Origin *string
```

- *Type:* *string

The telemetry source the quota applies to. Changing this value replaces the quota. Valid values are `logs`, `spans`, `metrics`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#origin | TelemetryQuota#origin}

---

##### `DroppingThreshold`<sup>Optional</sup> <a name="DroppingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.droppingThreshold"></a>

```go
DroppingThreshold *f64
```

- *Type:* *f64

The percentage of the limit above which all events are dropped.

Must be greater than `sampling_threshold` when both are set. Removing it turns dropping off. Value must be between 1 and 150.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#dropping_threshold | TelemetryQuota#dropping_threshold}

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether the quota is enforced. Defaults to `true`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#enabled | TelemetryQuota#enabled}

---

##### `NotificationThresholds`<sup>Optional</sup> <a name="NotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.notificationThresholds"></a>

```go
NotificationThresholds interface{}
```

- *Type:* interface{}

The usage percentages at which notifications are sent, and the targets that receive them.

Updating this list replaces all of the quota's notification thresholds. At most 10 thresholds, each unique.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#notification_thresholds | TelemetryQuota#notification_thresholds}

---

##### `SamplingRate`<sup>Optional</sup> <a name="SamplingRate" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingRate"></a>

```go
SamplingRate *f64
```

- *Type:* *f64

The percentage of events to keep while the quota is sampling.

Must be set together with `sampling_threshold`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 99.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_rate | TelemetryQuota#sampling_rate}

---

##### `SamplingThreshold`<sup>Optional</sup> <a name="SamplingThreshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaConfig.property.samplingThreshold"></a>

```go
SamplingThreshold *f64
```

- *Type:* *f64

The percentage of the limit above which events are sampled.

Must be set together with `sampling_rate`. Not supported when `origin` is `metrics`. Removing it turns sampling off. Value must be between 1 and 149.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#sampling_threshold | TelemetryQuota#sampling_threshold}

---

### TelemetryQuotaNotificationThresholds <a name="TelemetryQuotaNotificationThresholds" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

&telemetryquota.TelemetryQuotaNotificationThresholds {
	Targets: *[]*string,
	Threshold: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.targets">Targets</a></code> | <code>*[]*string</code> | The notification targets, such as `@user@example.com` or `@slack-channel`. Between 1 and 10 targets, each at most 200 characters. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.threshold">Threshold</a></code> | <code>*f64</code> | The percentage of the quota limit at which notifications are sent. Value must be between 0 and 150. |

---

##### `Targets`<sup>Required</sup> <a name="Targets" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.targets"></a>

```go
Targets *[]*string
```

- *Type:* *[]*string

The notification targets, such as `@user@example.com` or `@slack-channel`. Between 1 and 10 targets, each at most 200 characters.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#targets | TelemetryQuota#targets}

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholds.property.threshold"></a>

```go
Threshold *f64
```

- *Type:* *f64

The percentage of the quota limit at which notifications are sent. Value must be between 0 and 150.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/telemetry_quota#threshold | TelemetryQuota#threshold}

---

## Classes <a name="Classes" id="Classes"></a>

### TelemetryQuotaNotificationThresholdsList <a name="TelemetryQuotaNotificationThresholdsList" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

telemetryquota.NewTelemetryQuotaNotificationThresholdsList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) TelemetryQuotaNotificationThresholdsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get"></a>

```go
func Get(index *f64) TelemetryQuotaNotificationThresholdsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### TelemetryQuotaNotificationThresholdsOutputReference <a name="TelemetryQuotaNotificationThresholdsOutputReference" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/telemetryquota"

telemetryquota.NewTelemetryQuotaNotificationThresholdsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) TelemetryQuotaNotificationThresholdsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targetsInput">TargetsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.thresholdInput">ThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targets">Targets</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.threshold">Threshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `TargetsInput`<sup>Optional</sup> <a name="TargetsInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targetsInput"></a>

```go
func TargetsInput() *[]*string
```

- *Type:* *[]*string

---

##### `ThresholdInput`<sup>Optional</sup> <a name="ThresholdInput" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.thresholdInput"></a>

```go
func ThresholdInput() *f64
```

- *Type:* *f64

---

##### `Targets`<sup>Required</sup> <a name="Targets" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.targets"></a>

```go
func Targets() *[]*string
```

- *Type:* *[]*string

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.threshold"></a>

```go
func Threshold() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.telemetryQuota.TelemetryQuotaNotificationThresholdsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



