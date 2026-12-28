# `securityAnalystSituationalKnowledge` Submodule <a name="`securityAnalystSituationalKnowledge` Submodule" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityAnalystSituationalKnowledge <a name="SecurityAnalystSituationalKnowledge" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge | datadog_security_analyst_situational_knowledge}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/securityanalystsituationalknowledge"

securityanalystsituationalknowledge.NewSecurityAnalystSituationalKnowledge(scope Construct, id *string, config SecurityAnalystSituationalKnowledgeConfig) SecurityAnalystSituationalKnowledge
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig">SecurityAnalystSituationalKnowledgeConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig">SecurityAnalystSituationalKnowledgeConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetApplicableDatasource">ResetApplicableDatasource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetExpirationTime">ResetExpirationTime</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTitle">ResetTitle</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetApplicableDatasource` <a name="ResetApplicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetApplicableDatasource"></a>

```go
func ResetApplicableDatasource()
```

##### `ResetExpirationTime` <a name="ResetExpirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetExpirationTime"></a>

```go
func ResetExpirationTime()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTags"></a>

```go
func ResetTags()
```

##### `ResetTitle` <a name="ResetTitle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.resetTitle"></a>

```go
func ResetTitle()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/securityanalystsituationalknowledge"

securityanalystsituationalknowledge.SecurityAnalystSituationalKnowledge_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/securityanalystsituationalknowledge"

securityanalystsituationalknowledge.SecurityAnalystSituationalKnowledge_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/securityanalystsituationalknowledge"

securityanalystsituationalknowledge.SecurityAnalystSituationalKnowledge_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/securityanalystsituationalknowledge"

securityanalystsituationalknowledge.SecurityAnalystSituationalKnowledge_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a SecurityAnalystSituationalKnowledge resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the SecurityAnalystSituationalKnowledge to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing SecurityAnalystSituationalKnowledge that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the SecurityAnalystSituationalKnowledge to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.authorUuid">AuthorUuid</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.version">Version</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasourceInput">ApplicableDatasourceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.contentInput">ContentInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTimeInput">ExpirationTimeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.statusInput">StatusInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tagsInput">TagsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.titleInput">TitleInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasource">ApplicableDatasource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.content">Content</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTime">ExpirationTime</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.status">Status</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tags">Tags</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.title">Title</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `AuthorUuid`<sup>Required</sup> <a name="AuthorUuid" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.authorUuid"></a>

```go
func AuthorUuid() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.version"></a>

```go
func Version() *f64
```

- *Type:* *f64

---

##### `ApplicableDatasourceInput`<sup>Optional</sup> <a name="ApplicableDatasourceInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasourceInput"></a>

```go
func ApplicableDatasourceInput() *string
```

- *Type:* *string

---

##### `ContentInput`<sup>Optional</sup> <a name="ContentInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.contentInput"></a>

```go
func ContentInput() *string
```

- *Type:* *string

---

##### `ExpirationTimeInput`<sup>Optional</sup> <a name="ExpirationTimeInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTimeInput"></a>

```go
func ExpirationTimeInput() *string
```

- *Type:* *string

---

##### `StatusInput`<sup>Optional</sup> <a name="StatusInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.statusInput"></a>

```go
func StatusInput() *string
```

- *Type:* *string

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tagsInput"></a>

```go
func TagsInput() *[]*string
```

- *Type:* *[]*string

---

##### `TitleInput`<sup>Optional</sup> <a name="TitleInput" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.titleInput"></a>

```go
func TitleInput() *string
```

- *Type:* *string

---

##### `ApplicableDatasource`<sup>Required</sup> <a name="ApplicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.applicableDatasource"></a>

```go
func ApplicableDatasource() *string
```

- *Type:* *string

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.content"></a>

```go
func Content() *string
```

- *Type:* *string

---

##### `ExpirationTime`<sup>Required</sup> <a name="ExpirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.expirationTime"></a>

```go
func ExpirationTime() *string
```

- *Type:* *string

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.status"></a>

```go
func Status() *string
```

- *Type:* *string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tags"></a>

```go
func Tags() *[]*string
```

- *Type:* *[]*string

---

##### `Title`<sup>Required</sup> <a name="Title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.title"></a>

```go
func Title() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledge.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityAnalystSituationalKnowledgeConfig <a name="SecurityAnalystSituationalKnowledgeConfig" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-datadog-go/datadog/v18/securityanalystsituationalknowledge"

&securityanalystsituationalknowledge.SecurityAnalystSituationalKnowledgeConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Content: *string,
	Status: *string,
	ApplicableDatasource: *string,
	ExpirationTime: *string,
	Tags: *[]*string,
	Title: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.content">Content</a></code> | <code>*string</code> | The note Bits Security Analyst reads. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.status">Status</a></code> | <code>*string</code> | The status of an entry. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.applicableDatasource">ApplicableDatasource</a></code> | <code>*string</code> | The data source the entry is about. `null` when none is set. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.expirationTime">ExpirationTime</a></code> | <code>*string</code> | When the entry expires. `null` when it never expires. Must have at most millisecond precision. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.tags">Tags</a></code> | <code>*[]*string</code> | The tags of the entry. Empty when the entry has none. |
| <code><a href="#@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.title">Title</a></code> | <code>*string</code> | The title of the entry. `null` when the entry has none. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.content"></a>

```go
Content *string
```

- *Type:* *string

The note Bits Security Analyst reads.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#content | SecurityAnalystSituationalKnowledge#content}

---

##### `Status`<sup>Required</sup> <a name="Status" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.status"></a>

```go
Status *string
```

- *Type:* *string

The status of an entry.

Bits Security Analyst reads `enabled` entries only. These operations only ever
return `enabled` or `disabled`: entries awaiting review in Datadog never appear in them. An entry past its
`expiration_time` keeps its status, and Bits Security Analyst no longer reads it. Valid values are `disabled`, `enabled`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#status | SecurityAnalystSituationalKnowledge#status}

---

##### `ApplicableDatasource`<sup>Optional</sup> <a name="ApplicableDatasource" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.applicableDatasource"></a>

```go
ApplicableDatasource *string
```

- *Type:* *string

The data source the entry is about. `null` when none is set.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#applicable_datasource | SecurityAnalystSituationalKnowledge#applicable_datasource}

---

##### `ExpirationTime`<sup>Optional</sup> <a name="ExpirationTime" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.expirationTime"></a>

```go
ExpirationTime *string
```

- *Type:* *string

When the entry expires. `null` when it never expires. Must have at most millisecond precision.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#expiration_time | SecurityAnalystSituationalKnowledge#expiration_time}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.tags"></a>

```go
Tags *[]*string
```

- *Type:* *[]*string

The tags of the entry. Empty when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#tags | SecurityAnalystSituationalKnowledge#tags}

---

##### `Title`<sup>Optional</sup> <a name="Title" id="@cdktn/provider-datadog.securityAnalystSituationalKnowledge.SecurityAnalystSituationalKnowledgeConfig.property.title"></a>

```go
Title *string
```

- *Type:* *string

The title of the entry. `null` when the entry has none.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/security_analyst_situational_knowledge#title | SecurityAnalystSituationalKnowledge#title}

---



