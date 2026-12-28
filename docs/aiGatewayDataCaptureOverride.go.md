# `aiGatewayDataCaptureOverride` Submodule <a name="`aiGatewayDataCaptureOverride` Submodule" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayDataCaptureOverride <a name="AiGatewayDataCaptureOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override | datadog_ai_gateway_data_capture_override}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaydatacaptureoverride"

aigatewaydatacaptureoverride.NewAiGatewayDataCaptureOverride(scope Construct, id *string, config AiGatewayDataCaptureOverrideConfig) AiGatewayDataCaptureOverride
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig">AiGatewayDataCaptureOverrideConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig">AiGatewayDataCaptureOverrideConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture">ResetConfirmFullCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture">ResetMetadataCapture</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId">ResetTeamId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId">ResetUserId</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetConfirmFullCapture` <a name="ResetConfirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetConfirmFullCapture"></a>

```go
func ResetConfirmFullCapture()
```

##### `ResetMetadataCapture` <a name="ResetMetadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetMetadataCapture"></a>

```go
func ResetMetadataCapture()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTags"></a>

```go
func ResetTags()
```

##### `ResetTeamId` <a name="ResetTeamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetTeamId"></a>

```go
func ResetTeamId()
```

##### `ResetUserId` <a name="ResetUserId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.resetUserId"></a>

```go
func ResetUserId()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaydatacaptureoverride"

aigatewaydatacaptureoverride.AiGatewayDataCaptureOverride_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaydatacaptureoverride"

aigatewaydatacaptureoverride.AiGatewayDataCaptureOverride_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaydatacaptureoverride"

aigatewaydatacaptureoverride.AiGatewayDataCaptureOverride_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaydatacaptureoverride"

aigatewaydatacaptureoverride.AiGatewayDataCaptureOverride_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a AiGatewayDataCaptureOverride resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the AiGatewayDataCaptureOverride to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing AiGatewayDataCaptureOverride that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayDataCaptureOverride to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision">Revision</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput">ConfirmFullCaptureInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput">MetadataCaptureInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput">ModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput">TagsInput</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput">TeamIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput">UserIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture">ConfirmFullCapture</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture">MetadataCapture</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode">Mode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags">Tags</a></code> | <code>*map[string]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId">TeamId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId">UserId</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Revision`<sup>Required</sup> <a name="Revision" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.revision"></a>

```go
func Revision() *f64
```

- *Type:* *f64

---

##### `ConfirmFullCaptureInput`<sup>Optional</sup> <a name="ConfirmFullCaptureInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCaptureInput"></a>

```go
func ConfirmFullCaptureInput() interface{}
```

- *Type:* interface{}

---

##### `MetadataCaptureInput`<sup>Optional</sup> <a name="MetadataCaptureInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCaptureInput"></a>

```go
func MetadataCaptureInput() *[]*string
```

- *Type:* *[]*string

---

##### `ModeInput`<sup>Optional</sup> <a name="ModeInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.modeInput"></a>

```go
func ModeInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tagsInput"></a>

```go
func TagsInput() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `TeamIdInput`<sup>Optional</sup> <a name="TeamIdInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamIdInput"></a>

```go
func TeamIdInput() *string
```

- *Type:* *string

---

##### `UserIdInput`<sup>Optional</sup> <a name="UserIdInput" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userIdInput"></a>

```go
func UserIdInput() *string
```

- *Type:* *string

---

##### `ConfirmFullCapture`<sup>Required</sup> <a name="ConfirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.confirmFullCapture"></a>

```go
func ConfirmFullCapture() interface{}
```

- *Type:* interface{}

---

##### `MetadataCapture`<sup>Required</sup> <a name="MetadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.metadataCapture"></a>

```go
func MetadataCapture() *[]*string
```

- *Type:* *[]*string

---

##### `Mode`<sup>Required</sup> <a name="Mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.mode"></a>

```go
func Mode() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tags"></a>

```go
func Tags() *map[string]*string
```

- *Type:* *map[string]*string

---

##### `TeamId`<sup>Required</sup> <a name="TeamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.teamId"></a>

```go
func TeamId() *string
```

- *Type:* *string

---

##### `UserId`<sup>Required</sup> <a name="UserId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.userId"></a>

```go
func UserId() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverride.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayDataCaptureOverrideConfig <a name="AiGatewayDataCaptureOverrideConfig" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewaydatacaptureoverride"

&aigatewaydatacaptureoverride.AiGatewayDataCaptureOverrideConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Mode: *string,
	Name: *string,
	ConfirmFullCapture: interface{},
	MetadataCapture: *[]*string,
	Tags: *map[string]*string,
	TeamId: *string,
	UserId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode">Mode</a></code> | <code>*string</code> | Data capture mode for matching requests. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name">Name</a></code> | <code>*string</code> | Display name of the override. Names need not be unique. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture">ConfirmFullCapture</a></code> | <code>interface{}</code> | Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture">MetadataCapture</a></code> | <code>*[]*string</code> | Items that Metadata-only capture adds to matching spans. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags">Tags</a></code> | <code>*map[string]*string</code> | Request tags the override matches, such as `provider`, `model`, or `ml_app`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId">TeamId</a></code> | <code>*string</code> | UUID of a Datadog Team. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId">UserId</a></code> | <code>*string</code> | UUID of a Datadog user. When set, the override matches requests from this user. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Mode`<sup>Required</sup> <a name="Mode" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.mode"></a>

```go
Mode *string
```

- *Type:* *string

Data capture mode for matching requests.

`metadata_only` records request metadata without prompt or completion content; `full_capture` also records content. Valid values are `metadata_only`, `full_capture`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#mode | AiGatewayDataCaptureOverride#mode}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Display name of the override. Names need not be unique. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#name | AiGatewayDataCaptureOverride#name}

---

##### `ConfirmFullCapture`<sup>Optional</sup> <a name="ConfirmFullCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.confirmFullCapture"></a>

```go
ConfirmFullCapture interface{}
```

- *Type:* interface{}

Set to `true` to confirm a change that can turn on full capture for more requests, such as creating a `full_capture` override or deleting a `metadata_only` one.

The API rejects such a change without it. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#confirm_full_capture | AiGatewayDataCaptureOverride#confirm_full_capture}

---

##### `MetadataCapture`<sup>Optional</sup> <a name="MetadataCapture" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.metadataCapture"></a>

```go
MetadataCapture *[]*string
```

- *Type:* *[]*string

Items that Metadata-only capture adds to matching spans.

Some items require others: `tool_output_size`, `tool_names`, and `conversation_shape` require `tool_usage`, and `input_size_by_role` requires `tool_output_size`. When unset, Terraform leaves the current items unchanged. To record no items, use an empty set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#metadata_capture | AiGatewayDataCaptureOverride#metadata_capture}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.tags"></a>

```go
Tags *map[string]*string
```

- *Type:* *map[string]*string

Request tags the override matches, such as `provider`, `model`, or `ml_app`.

A request matches when it has all of these tags. Keys must be lowercase.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#tags | AiGatewayDataCaptureOverride#tags}

---

##### `TeamId`<sup>Optional</sup> <a name="TeamId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.teamId"></a>

```go
TeamId *string
```

- *Type:* *string

UUID of a Datadog Team.

When set, the override matches requests that select this team with the `x-ai-gateway-team` header. At least one of `team_id`, `user_id`, and `tags` is required.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#team_id | AiGatewayDataCaptureOverride#team_id}

---

##### `UserId`<sup>Optional</sup> <a name="UserId" id="@cdktn/provider-datadog.aiGatewayDataCaptureOverride.AiGatewayDataCaptureOverrideConfig.property.userId"></a>

```go
UserId *string
```

- *Type:* *string

UUID of a Datadog user. When set, the override matches requests from this user.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_data_capture_override#user_id | AiGatewayDataCaptureOverride#user_id}

---



