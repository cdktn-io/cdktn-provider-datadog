# `gcpUcConfig` Submodule <a name="`gcpUcConfig` Submodule" id="@cdktn/provider-datadog.gcpUcConfig"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### GcpUcConfig <a name="GcpUcConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config | datadog_gcp_uc_config}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/gcpucconfig"

gcpucconfig.NewGcpUcConfig(scope Construct, id *string, config GcpUcConfigConfig) GcpUcConfig
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig">GcpUcConfigConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig">GcpUcConfigConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig">PutCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetCudMetadataConfig">ResetCudMetadataConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetExportPrefix">ResetExportPrefix</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutCudMetadataConfig` <a name="PutCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig"></a>

```go
func PutCudMetadataConfig(value GcpUcConfigCudMetadataConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.putCudMetadataConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

---

##### `ResetCudMetadataConfig` <a name="ResetCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetCudMetadataConfig"></a>

```go
func ResetCudMetadataConfig()
```

##### `ResetExportPrefix` <a name="ResetExportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.resetExportPrefix"></a>

```go
func ResetExportPrefix()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/gcpucconfig"

gcpucconfig.GcpUcConfig_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/gcpucconfig"

gcpucconfig.GcpUcConfig_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/gcpucconfig"

gcpucconfig.GcpUcConfig_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/gcpucconfig"

gcpucconfig.GcpUcConfig_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a GcpUcConfig resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the GcpUcConfig to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing GcpUcConfig that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the GcpUcConfig to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.createdAt">CreatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfig">CudMetadataConfig</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference">GcpUcConfigCudMetadataConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataErrorCodes">CudMetadataErrorCodes</a></code> | <code>*[]*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataState">CudMetadataState</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataStatusUpdatedAt">CudMetadataStatusUpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dataset">Dataset</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.errorMessages">ErrorMessages</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.months">Months</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.statusUpdatedAt">StatusUpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.updatedAt">UpdatedAt</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountIdInput">BillingAccountIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketNameInput">BucketNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfigInput">CudMetadataConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetNameInput">ExportDatasetNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefixInput">ExportPrefixInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectNameInput">ExportProjectNameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccountInput">ServiceAccountInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountId">BillingAccountId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketName">BucketName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetName">ExportDatasetName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefix">ExportPrefix</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectName">ExportProjectName</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccount">ServiceAccount</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `CreatedAt`<sup>Required</sup> <a name="CreatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.createdAt"></a>

```go
func CreatedAt() *string
```

- *Type:* *string

---

##### `CudMetadataConfig`<sup>Required</sup> <a name="CudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfig"></a>

```go
func CudMetadataConfig() GcpUcConfigCudMetadataConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference">GcpUcConfigCudMetadataConfigOutputReference</a>

---

##### `CudMetadataErrorCodes`<sup>Required</sup> <a name="CudMetadataErrorCodes" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataErrorCodes"></a>

```go
func CudMetadataErrorCodes() *[]*f64
```

- *Type:* *[]*f64

---

##### `CudMetadataState`<sup>Required</sup> <a name="CudMetadataState" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataState"></a>

```go
func CudMetadataState() *string
```

- *Type:* *string

---

##### `CudMetadataStatusUpdatedAt`<sup>Required</sup> <a name="CudMetadataStatusUpdatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataStatusUpdatedAt"></a>

```go
func CudMetadataStatusUpdatedAt() *string
```

- *Type:* *string

---

##### `Dataset`<sup>Required</sup> <a name="Dataset" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.dataset"></a>

```go
func Dataset() *string
```

- *Type:* *string

---

##### `ErrorMessages`<sup>Required</sup> <a name="ErrorMessages" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.errorMessages"></a>

```go
func ErrorMessages() *[]*string
```

- *Type:* *[]*string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Months`<sup>Required</sup> <a name="Months" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.months"></a>

```go
func Months() *f64
```

- *Type:* *f64

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `StatusUpdatedAt`<sup>Required</sup> <a name="StatusUpdatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.statusUpdatedAt"></a>

```go
func StatusUpdatedAt() *string
```

- *Type:* *string

---

##### `UpdatedAt`<sup>Required</sup> <a name="UpdatedAt" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.updatedAt"></a>

```go
func UpdatedAt() *string
```

- *Type:* *string

---

##### `BillingAccountIdInput`<sup>Optional</sup> <a name="BillingAccountIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountIdInput"></a>

```go
func BillingAccountIdInput() *string
```

- *Type:* *string

---

##### `BucketNameInput`<sup>Optional</sup> <a name="BucketNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketNameInput"></a>

```go
func BucketNameInput() *string
```

- *Type:* *string

---

##### `CudMetadataConfigInput`<sup>Optional</sup> <a name="CudMetadataConfigInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.cudMetadataConfigInput"></a>

```go
func CudMetadataConfigInput() interface{}
```

- *Type:* interface{}

---

##### `ExportDatasetNameInput`<sup>Optional</sup> <a name="ExportDatasetNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetNameInput"></a>

```go
func ExportDatasetNameInput() *string
```

- *Type:* *string

---

##### `ExportPrefixInput`<sup>Optional</sup> <a name="ExportPrefixInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefixInput"></a>

```go
func ExportPrefixInput() *string
```

- *Type:* *string

---

##### `ExportProjectNameInput`<sup>Optional</sup> <a name="ExportProjectNameInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectNameInput"></a>

```go
func ExportProjectNameInput() *string
```

- *Type:* *string

---

##### `ServiceAccountInput`<sup>Optional</sup> <a name="ServiceAccountInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccountInput"></a>

```go
func ServiceAccountInput() *string
```

- *Type:* *string

---

##### `BillingAccountId`<sup>Required</sup> <a name="BillingAccountId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.billingAccountId"></a>

```go
func BillingAccountId() *string
```

- *Type:* *string

---

##### `BucketName`<sup>Required</sup> <a name="BucketName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.bucketName"></a>

```go
func BucketName() *string
```

- *Type:* *string

---

##### `ExportDatasetName`<sup>Required</sup> <a name="ExportDatasetName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportDatasetName"></a>

```go
func ExportDatasetName() *string
```

- *Type:* *string

---

##### `ExportPrefix`<sup>Required</sup> <a name="ExportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportPrefix"></a>

```go
func ExportPrefix() *string
```

- *Type:* *string

---

##### `ExportProjectName`<sup>Required</sup> <a name="ExportProjectName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.exportProjectName"></a>

```go
func ExportProjectName() *string
```

- *Type:* *string

---

##### `ServiceAccount`<sup>Required</sup> <a name="ServiceAccount" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.serviceAccount"></a>

```go
func ServiceAccount() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfig.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### GcpUcConfigConfig <a name="GcpUcConfigConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/gcpucconfig"

&gcpucconfig.GcpUcConfigConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	BillingAccountId: *string,
	BucketName: *string,
	ExportDatasetName: *string,
	ExportProjectName: *string,
	ServiceAccount: *string,
	CudMetadataConfig: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.gcpUcConfig.GcpUcConfigCudMetadataConfig,
	ExportPrefix: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.billingAccountId">BillingAccountId</a></code> | <code>*string</code> | The Google Cloud account ID. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.bucketName">BucketName</a></code> | <code>*string</code> | The Google Cloud bucket name used to store the Usage Cost export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportDatasetName">ExportDatasetName</a></code> | <code>*string</code> | The export dataset name used for the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportProjectName">ExportProjectName</a></code> | <code>*string</code> | The name of the Google Cloud Usage Cost report. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.serviceAccount">ServiceAccount</a></code> | <code>*string</code> | The unique Google Cloud service account email. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.cudMetadataConfig">CudMetadataConfig</a></code> | <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a></code> | The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportPrefix">ExportPrefix</a></code> | <code>*string</code> | The export prefix used for the Google Cloud Usage Cost report. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `BillingAccountId`<sup>Required</sup> <a name="BillingAccountId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.billingAccountId"></a>

```go
BillingAccountId *string
```

- *Type:* *string

The Google Cloud account ID.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#billing_account_id | GcpUcConfig#billing_account_id}

---

##### `BucketName`<sup>Required</sup> <a name="BucketName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.bucketName"></a>

```go
BucketName *string
```

- *Type:* *string

The Google Cloud bucket name used to store the Usage Cost export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#bucket_name | GcpUcConfig#bucket_name}

---

##### `ExportDatasetName`<sup>Required</sup> <a name="ExportDatasetName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportDatasetName"></a>

```go
ExportDatasetName *string
```

- *Type:* *string

The export dataset name used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_dataset_name | GcpUcConfig#export_dataset_name}

---

##### `ExportProjectName`<sup>Required</sup> <a name="ExportProjectName" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportProjectName"></a>

```go
ExportProjectName *string
```

- *Type:* *string

The name of the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_project_name | GcpUcConfig#export_project_name}

---

##### `ServiceAccount`<sup>Required</sup> <a name="ServiceAccount" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.serviceAccount"></a>

```go
ServiceAccount *string
```

- *Type:* *string

The unique Google Cloud service account email.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#service_account | GcpUcConfig#service_account}

---

##### `CudMetadataConfig`<sup>Optional</sup> <a name="CudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.cudMetadataConfig"></a>

```go
CudMetadataConfig GcpUcConfigCudMetadataConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig">GcpUcConfigCudMetadataConfig</a>

The BigQuery table Datadog reads the Google Cloud committed use discount (CUD) metadata export from.

Adding, changing, or removing it updates the account in place. Removing it turns the CUD metadata export off. A CUD metadata config set outside Terraform (for example in the Datadog UI) is ignored until it is declared here or the resource is imported. When the account is replaced, a CUD metadata config set outside Terraform is dropped unless it is declared here. Not available on the Government sites (US1-FED and US2-FED).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#cud_metadata_config | GcpUcConfig#cud_metadata_config}

---

##### `ExportPrefix`<sup>Optional</sup> <a name="ExportPrefix" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigConfig.property.exportPrefix"></a>

```go
ExportPrefix *string
```

- *Type:* *string

The export prefix used for the Google Cloud Usage Cost report.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#export_prefix | GcpUcConfig#export_prefix}

---

### GcpUcConfigCudMetadataConfig <a name="GcpUcConfigCudMetadataConfig" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/gcpucconfig"

&gcpucconfig.GcpUcConfigCudMetadataConfig {
	DatasetId: *string,
	ProjectId: *string,
	TableId: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.datasetId">DatasetId</a></code> | <code>*string</code> | The BigQuery dataset ID of the CUD metadata export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.projectId">ProjectId</a></code> | <code>*string</code> | The Google Cloud project ID of the CUD metadata export. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.tableId">TableId</a></code> | <code>*string</code> | The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`. |

---

##### `DatasetId`<sup>Required</sup> <a name="DatasetId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.datasetId"></a>

```go
DatasetId *string
```

- *Type:* *string

The BigQuery dataset ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#dataset_id | GcpUcConfig#dataset_id}

---

##### `ProjectId`<sup>Required</sup> <a name="ProjectId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.projectId"></a>

```go
ProjectId *string
```

- *Type:* *string

The Google Cloud project ID of the CUD metadata export.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#project_id | GcpUcConfig#project_id}

---

##### `TableId`<sup>Required</sup> <a name="TableId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfig.property.tableId"></a>

```go
TableId *string
```

- *Type:* *string

The BigQuery table ID of the CUD metadata export. Google Cloud names it `cud_subscriptions_export`. Valid values are `cud_subscriptions_export`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/gcp_uc_config#table_id | GcpUcConfig#table_id}

---

## Classes <a name="Classes" id="Classes"></a>

### GcpUcConfigCudMetadataConfigOutputReference <a name="GcpUcConfigCudMetadataConfigOutputReference" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/gcpucconfig"

gcpucconfig.NewGcpUcConfigCudMetadataConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) GcpUcConfigCudMetadataConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetIdInput">DatasetIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectIdInput">ProjectIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableIdInput">TableIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetId">DatasetId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectId">ProjectId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableId">TableId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DatasetIdInput`<sup>Optional</sup> <a name="DatasetIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetIdInput"></a>

```go
func DatasetIdInput() *string
```

- *Type:* *string

---

##### `ProjectIdInput`<sup>Optional</sup> <a name="ProjectIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectIdInput"></a>

```go
func ProjectIdInput() *string
```

- *Type:* *string

---

##### `TableIdInput`<sup>Optional</sup> <a name="TableIdInput" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableIdInput"></a>

```go
func TableIdInput() *string
```

- *Type:* *string

---

##### `DatasetId`<sup>Required</sup> <a name="DatasetId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.datasetId"></a>

```go
func DatasetId() *string
```

- *Type:* *string

---

##### `ProjectId`<sup>Required</sup> <a name="ProjectId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.projectId"></a>

```go
func ProjectId() *string
```

- *Type:* *string

---

##### `TableId`<sup>Required</sup> <a name="TableId" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.tableId"></a>

```go
func TableId() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.gcpUcConfig.GcpUcConfigCudMetadataConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



