# `aiGatewayProvider` Submodule <a name="`aiGatewayProvider` Submodule" id="@cdktn/provider-datadog.aiGatewayProvider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AiGatewayProvider <a name="AiGatewayProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider | datadog_ai_gateway_provider}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayprovider"

aigatewayprovider.NewAiGatewayProvider(scope Construct, id *string, config AiGatewayProviderConfig) AiGatewayProvider
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig">AiGatewayProviderConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig">AiGatewayProviderConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig">PutIntegrationConfig</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetCostMultiplier">ResetCostMultiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationAccountId">ResetIntegrationAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationConfig">ResetIntegrationConfig</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutIntegrationConfig` <a name="PutIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig"></a>

```go
func PutIntegrationConfig(value AiGatewayProviderIntegrationConfig)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.putIntegrationConfig.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

---

##### `ResetCostMultiplier` <a name="ResetCostMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetCostMultiplier"></a>

```go
func ResetCostMultiplier()
```

##### `ResetIntegrationAccountId` <a name="ResetIntegrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationAccountId"></a>

```go
func ResetIntegrationAccountId()
```

##### `ResetIntegrationConfig` <a name="ResetIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.resetIntegrationConfig"></a>

```go
func ResetIntegrationConfig()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayprovider"

aigatewayprovider.AiGatewayProvider_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayprovider"

aigatewayprovider.AiGatewayProvider_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayprovider"

aigatewayprovider.AiGatewayProvider_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayprovider"

aigatewayprovider.AiGatewayProvider_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a AiGatewayProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the AiGatewayProvider to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing AiGatewayProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the AiGatewayProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfig">IntegrationConfig</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference">AiGatewayProviderIntegrationConfigOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplierInput">CostMultiplierInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountIdInput">IntegrationAccountIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfigInput">IntegrationConfigInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProviderInput">KnownProviderInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slugInput">SlugInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplier">CostMultiplier</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountId">IntegrationAccountId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProvider">KnownProvider</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slug">Slug</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `IntegrationConfig`<sup>Required</sup> <a name="IntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfig"></a>

```go
func IntegrationConfig() AiGatewayProviderIntegrationConfigOutputReference
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference">AiGatewayProviderIntegrationConfigOutputReference</a>

---

##### `CostMultiplierInput`<sup>Optional</sup> <a name="CostMultiplierInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplierInput"></a>

```go
func CostMultiplierInput() *f64
```

- *Type:* *f64

---

##### `IntegrationAccountIdInput`<sup>Optional</sup> <a name="IntegrationAccountIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountIdInput"></a>

```go
func IntegrationAccountIdInput() *string
```

- *Type:* *string

---

##### `IntegrationConfigInput`<sup>Optional</sup> <a name="IntegrationConfigInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationConfigInput"></a>

```go
func IntegrationConfigInput() interface{}
```

- *Type:* interface{}

---

##### `KnownProviderInput`<sup>Optional</sup> <a name="KnownProviderInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProviderInput"></a>

```go
func KnownProviderInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `SlugInput`<sup>Optional</sup> <a name="SlugInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slugInput"></a>

```go
func SlugInput() *string
```

- *Type:* *string

---

##### `CostMultiplier`<sup>Required</sup> <a name="CostMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.costMultiplier"></a>

```go
func CostMultiplier() *f64
```

- *Type:* *f64

---

##### `IntegrationAccountId`<sup>Required</sup> <a name="IntegrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.integrationAccountId"></a>

```go
func IntegrationAccountId() *string
```

- *Type:* *string

---

##### `KnownProvider`<sup>Required</sup> <a name="KnownProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.knownProvider"></a>

```go
func KnownProvider() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Slug`<sup>Required</sup> <a name="Slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.slug"></a>

```go
func Slug() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProvider.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### AiGatewayProviderConfig <a name="AiGatewayProviderConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayprovider"

&aigatewayprovider.AiGatewayProviderConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	KnownProvider: *string,
	Name: *string,
	Slug: *string,
	CostMultiplier: *f64,
	IntegrationAccountId: *string,
	IntegrationConfig: github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18.aiGatewayProvider.AiGatewayProviderIntegrationConfig,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.knownProvider">KnownProvider</a></code> | <code>*string</code> | Provider implementation. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.name">Name</a></code> | <code>*string</code> | Human-readable name of the provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.slug">Slug</a></code> | <code>*string</code> | Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.costMultiplier">CostMultiplier</a></code> | <code>*f64</code> | Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationAccountId">IntegrationAccountId</a></code> | <code>*string</code> | ID of the integration account that holds the vendor credentials. Changing it forces a new provider. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationConfig">IntegrationConfig</a></code> | <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a></code> | Provider-specific integration settings. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `KnownProvider`<sup>Required</sup> <a name="KnownProvider" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.knownProvider"></a>

```go
KnownProvider *string
```

- *Type:* *string

Provider implementation.

Use `custom` for an OpenAI-compatible endpoint. Changing it forces a new provider. Valid values are `custom`, `anthropic`, `openai`, `azure_openai`, `bedrock`, `gemini`, `baseten`, `fireworks`, `together`, `typesafe`, `azure_foundry`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#known_provider | AiGatewayProvider#known_provider}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Human-readable name of the provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#name | AiGatewayProvider#name}

---

##### `Slug`<sup>Required</sup> <a name="Slug" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.slug"></a>

```go
Slug *string
```

- *Type:* *string

Routing identifier of the provider. Changing it forces a new provider. Must contain only letters, digits, hyphens, and underscores.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#slug | AiGatewayProvider#slug}

---

##### `CostMultiplier`<sup>Optional</sup> <a name="CostMultiplier" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.costMultiplier"></a>

```go
CostMultiplier *f64
```

- *Type:* *f64

Multiplier applied to provider costs. Must be greater than 0 and at most 1000000. The API defaults to 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#cost_multiplier | AiGatewayProvider#cost_multiplier}

---

##### `IntegrationAccountId`<sup>Optional</sup> <a name="IntegrationAccountId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationAccountId"></a>

```go
IntegrationAccountId *string
```

- *Type:* *string

ID of the integration account that holds the vendor credentials. Changing it forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_account_id | AiGatewayProvider#integration_account_id}

---

##### `IntegrationConfig`<sup>Optional</sup> <a name="IntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderConfig.property.integrationConfig"></a>

```go
IntegrationConfig AiGatewayProviderIntegrationConfig
```

- *Type:* <a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig">AiGatewayProviderIntegrationConfig</a>

Provider-specific integration settings.

The API returns this block for every `custom` provider, so it is computed when unset. Changing any field forces a new provider.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#integration_config | AiGatewayProvider#integration_config}

---

### AiGatewayProviderIntegrationConfig <a name="AiGatewayProviderIntegrationConfig" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayprovider"

&aigatewayprovider.AiGatewayProviderIntegrationConfig {
	BedrockRegion: *string,
	FoundryProject: *string,
	FoundryResourceId: *string,
	Location: *string,
	ProjectId: *string,
	SupportedOperations: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.bedrockRegion">BedrockRegion</a></code> | <code>*string</code> | AWS region, for `bedrock` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryProject">FoundryProject</a></code> | <code>*string</code> | Azure AI Foundry project name, for `azure_foundry` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryResourceId">FoundryResourceId</a></code> | <code>*string</code> | ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.location">Location</a></code> | <code>*string</code> | GCP location, for `gemini` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.projectId">ProjectId</a></code> | <code>*string</code> | GCP project ID, for `gemini` providers. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.supportedOperations">SupportedOperations</a></code> | <code>*[]*string</code> | Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`. |

---

##### `BedrockRegion`<sup>Optional</sup> <a name="BedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.bedrockRegion"></a>

```go
BedrockRegion *string
```

- *Type:* *string

AWS region, for `bedrock` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#bedrock_region | AiGatewayProvider#bedrock_region}

---

##### `FoundryProject`<sup>Optional</sup> <a name="FoundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryProject"></a>

```go
FoundryProject *string
```

- *Type:* *string

Azure AI Foundry project name, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_project | AiGatewayProvider#foundry_project}

---

##### `FoundryResourceId`<sup>Optional</sup> <a name="FoundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.foundryResourceId"></a>

```go
FoundryResourceId *string
```

- *Type:* *string

ARM resource ID of the Azure AI Foundry resource, for `azure_foundry` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#foundry_resource_id | AiGatewayProvider#foundry_resource_id}

---

##### `Location`<sup>Optional</sup> <a name="Location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.location"></a>

```go
Location *string
```

- *Type:* *string

GCP location, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#location | AiGatewayProvider#location}

---

##### `ProjectId`<sup>Optional</sup> <a name="ProjectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.projectId"></a>

```go
ProjectId *string
```

- *Type:* *string

GCP project ID, for `gemini` providers.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#project_id | AiGatewayProvider#project_id}

---

##### `SupportedOperations`<sup>Optional</sup> <a name="SupportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfig.property.supportedOperations"></a>

```go
SupportedOperations *[]*string
```

- *Type:* *[]*string

Operations that a `custom` provider discovered and manually added models support. The API defaults to `OPENAI_CHAT_COMPLETIONS`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/ai_gateway_provider#supported_operations | AiGatewayProvider#supported_operations}

---

## Classes <a name="Classes" id="Classes"></a>

### AiGatewayProviderIntegrationConfigOutputReference <a name="AiGatewayProviderIntegrationConfigOutputReference" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/aigatewayprovider"

aigatewayprovider.NewAiGatewayProviderIntegrationConfigOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) AiGatewayProviderIntegrationConfigOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetBedrockRegion">ResetBedrockRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryProject">ResetFoundryProject</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryResourceId">ResetFoundryResourceId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetLocation">ResetLocation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetProjectId">ResetProjectId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetSupportedOperations">ResetSupportedOperations</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetBedrockRegion` <a name="ResetBedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetBedrockRegion"></a>

```go
func ResetBedrockRegion()
```

##### `ResetFoundryProject` <a name="ResetFoundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryProject"></a>

```go
func ResetFoundryProject()
```

##### `ResetFoundryResourceId` <a name="ResetFoundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetFoundryResourceId"></a>

```go
func ResetFoundryResourceId()
```

##### `ResetLocation` <a name="ResetLocation" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetLocation"></a>

```go
func ResetLocation()
```

##### `ResetProjectId` <a name="ResetProjectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetProjectId"></a>

```go
func ResetProjectId()
```

##### `ResetSupportedOperations` <a name="ResetSupportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.resetSupportedOperations"></a>

```go
func ResetSupportedOperations()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegionInput">BedrockRegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProjectInput">FoundryProjectInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceIdInput">FoundryResourceIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.locationInput">LocationInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectIdInput">ProjectIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperationsInput">SupportedOperationsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegion">BedrockRegion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProject">FoundryProject</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceId">FoundryResourceId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.location">Location</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectId">ProjectId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperations">SupportedOperations</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BedrockRegionInput`<sup>Optional</sup> <a name="BedrockRegionInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegionInput"></a>

```go
func BedrockRegionInput() *string
```

- *Type:* *string

---

##### `FoundryProjectInput`<sup>Optional</sup> <a name="FoundryProjectInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProjectInput"></a>

```go
func FoundryProjectInput() *string
```

- *Type:* *string

---

##### `FoundryResourceIdInput`<sup>Optional</sup> <a name="FoundryResourceIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceIdInput"></a>

```go
func FoundryResourceIdInput() *string
```

- *Type:* *string

---

##### `LocationInput`<sup>Optional</sup> <a name="LocationInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.locationInput"></a>

```go
func LocationInput() *string
```

- *Type:* *string

---

##### `ProjectIdInput`<sup>Optional</sup> <a name="ProjectIdInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectIdInput"></a>

```go
func ProjectIdInput() *string
```

- *Type:* *string

---

##### `SupportedOperationsInput`<sup>Optional</sup> <a name="SupportedOperationsInput" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperationsInput"></a>

```go
func SupportedOperationsInput() *[]*string
```

- *Type:* *[]*string

---

##### `BedrockRegion`<sup>Required</sup> <a name="BedrockRegion" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.bedrockRegion"></a>

```go
func BedrockRegion() *string
```

- *Type:* *string

---

##### `FoundryProject`<sup>Required</sup> <a name="FoundryProject" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryProject"></a>

```go
func FoundryProject() *string
```

- *Type:* *string

---

##### `FoundryResourceId`<sup>Required</sup> <a name="FoundryResourceId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.foundryResourceId"></a>

```go
func FoundryResourceId() *string
```

- *Type:* *string

---

##### `Location`<sup>Required</sup> <a name="Location" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.location"></a>

```go
func Location() *string
```

- *Type:* *string

---

##### `ProjectId`<sup>Required</sup> <a name="ProjectId" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.projectId"></a>

```go
func ProjectId() *string
```

- *Type:* *string

---

##### `SupportedOperations`<sup>Required</sup> <a name="SupportedOperations" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.supportedOperations"></a>

```go
func SupportedOperations() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-datadog.aiGatewayProvider.AiGatewayProviderIntegrationConfigOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



