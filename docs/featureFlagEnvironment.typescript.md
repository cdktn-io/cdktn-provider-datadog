# `featureFlagEnvironment` Submodule <a name="`featureFlagEnvironment` Submodule" id="@cdktn/provider-datadog.featureFlagEnvironment"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### FeatureFlagEnvironment <a name="FeatureFlagEnvironment" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment | datadog_feature_flag_environment}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer"></a>

```typescript
import { featureFlagEnvironment } from '@cdktn/provider-datadog'

new featureFlagEnvironment.FeatureFlagEnvironment(scope: Construct, id: string, config: FeatureFlagEnvironmentConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig">FeatureFlagEnvironmentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig">FeatureFlagEnvironmentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetIsProduction">resetIsProduction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetObserveFullEvaluationData">resetObserveFullEvaluationData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetRequireFeatureFlagApproval">resetRequireFeatureFlagApproval</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetSubjectAuthorizationOidcProviderId">resetSubjectAuthorizationOidcProviderId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetSubjectAuthorizationState">resetSubjectAuthorizationState</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetIsProduction` <a name="resetIsProduction" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetIsProduction"></a>

```typescript
public resetIsProduction(): void
```

##### `resetObserveFullEvaluationData` <a name="resetObserveFullEvaluationData" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetObserveFullEvaluationData"></a>

```typescript
public resetObserveFullEvaluationData(): void
```

##### `resetRequireFeatureFlagApproval` <a name="resetRequireFeatureFlagApproval" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetRequireFeatureFlagApproval"></a>

```typescript
public resetRequireFeatureFlagApproval(): void
```

##### `resetSubjectAuthorizationOidcProviderId` <a name="resetSubjectAuthorizationOidcProviderId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetSubjectAuthorizationOidcProviderId"></a>

```typescript
public resetSubjectAuthorizationOidcProviderId(): void
```

##### `resetSubjectAuthorizationState` <a name="resetSubjectAuthorizationState" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.resetSubjectAuthorizationState"></a>

```typescript
public resetSubjectAuthorizationState(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a FeatureFlagEnvironment resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isConstruct"></a>

```typescript
import { featureFlagEnvironment } from '@cdktn/provider-datadog'

featureFlagEnvironment.FeatureFlagEnvironment.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformElement"></a>

```typescript
import { featureFlagEnvironment } from '@cdktn/provider-datadog'

featureFlagEnvironment.FeatureFlagEnvironment.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformResource"></a>

```typescript
import { featureFlagEnvironment } from '@cdktn/provider-datadog'

featureFlagEnvironment.FeatureFlagEnvironment.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport"></a>

```typescript
import { featureFlagEnvironment } from '@cdktn/provider-datadog'

featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a FeatureFlagEnvironment resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the FeatureFlagEnvironment to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing FeatureFlagEnvironment that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the FeatureFlagEnvironment to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.createdAt">createdAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformManaged">terraformManaged</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.updatedAt">updatedAt</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.isProductionInput">isProductionInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.observeFullEvaluationDataInput">observeFullEvaluationDataInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.queriesInput">queriesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.requireFeatureFlagApprovalInput">requireFeatureFlagApprovalInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationOidcProviderIdInput">subjectAuthorizationOidcProviderIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationStateInput">subjectAuthorizationStateInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.isProduction">isProduction</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.observeFullEvaluationData">observeFullEvaluationData</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.queries">queries</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.requireFeatureFlagApproval">requireFeatureFlagApproval</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationOidcProviderId">subjectAuthorizationOidcProviderId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationState">subjectAuthorizationState</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `createdAt`<sup>Required</sup> <a name="createdAt" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.createdAt"></a>

```typescript
public readonly createdAt: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `terraformManaged`<sup>Required</sup> <a name="terraformManaged" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.terraformManaged"></a>

```typescript
public readonly terraformManaged: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `updatedAt`<sup>Required</sup> <a name="updatedAt" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.updatedAt"></a>

```typescript
public readonly updatedAt: string;
```

- *Type:* string

---

##### `isProductionInput`<sup>Optional</sup> <a name="isProductionInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.isProductionInput"></a>

```typescript
public readonly isProductionInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `observeFullEvaluationDataInput`<sup>Optional</sup> <a name="observeFullEvaluationDataInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.observeFullEvaluationDataInput"></a>

```typescript
public readonly observeFullEvaluationDataInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `queriesInput`<sup>Optional</sup> <a name="queriesInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.queriesInput"></a>

```typescript
public readonly queriesInput: string[];
```

- *Type:* string[]

---

##### `requireFeatureFlagApprovalInput`<sup>Optional</sup> <a name="requireFeatureFlagApprovalInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.requireFeatureFlagApprovalInput"></a>

```typescript
public readonly requireFeatureFlagApprovalInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `subjectAuthorizationOidcProviderIdInput`<sup>Optional</sup> <a name="subjectAuthorizationOidcProviderIdInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationOidcProviderIdInput"></a>

```typescript
public readonly subjectAuthorizationOidcProviderIdInput: string;
```

- *Type:* string

---

##### `subjectAuthorizationStateInput`<sup>Optional</sup> <a name="subjectAuthorizationStateInput" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationStateInput"></a>

```typescript
public readonly subjectAuthorizationStateInput: string;
```

- *Type:* string

---

##### `isProduction`<sup>Required</sup> <a name="isProduction" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.isProduction"></a>

```typescript
public readonly isProduction: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `observeFullEvaluationData`<sup>Required</sup> <a name="observeFullEvaluationData" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.observeFullEvaluationData"></a>

```typescript
public readonly observeFullEvaluationData: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `queries`<sup>Required</sup> <a name="queries" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.queries"></a>

```typescript
public readonly queries: string[];
```

- *Type:* string[]

---

##### `requireFeatureFlagApproval`<sup>Required</sup> <a name="requireFeatureFlagApproval" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.requireFeatureFlagApproval"></a>

```typescript
public readonly requireFeatureFlagApproval: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `subjectAuthorizationOidcProviderId`<sup>Required</sup> <a name="subjectAuthorizationOidcProviderId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationOidcProviderId"></a>

```typescript
public readonly subjectAuthorizationOidcProviderId: string;
```

- *Type:* string

---

##### `subjectAuthorizationState`<sup>Required</sup> <a name="subjectAuthorizationState" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.subjectAuthorizationState"></a>

```typescript
public readonly subjectAuthorizationState: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironment.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### FeatureFlagEnvironmentConfig <a name="FeatureFlagEnvironmentConfig" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.Initializer"></a>

```typescript
import { featureFlagEnvironment } from '@cdktn/provider-datadog'

const featureFlagEnvironmentConfig: featureFlagEnvironment.FeatureFlagEnvironmentConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.name">name</a></code> | <code>string</code> | The name of the environment. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.queries">queries</a></code> | <code>string[]</code> | List of queries to define the environment scope. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.isProduction">isProduction</a></code> | <code>boolean \| cdktn.IResolvable</code> | Indicates whether this is a production environment. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.observeFullEvaluationData">observeFullEvaluationData</a></code> | <code>boolean \| cdktn.IResolvable</code> | Indicates whether feature flag evaluation events include original targeting identifiers and full evaluation context. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.requireFeatureFlagApproval">requireFeatureFlagApproval</a></code> | <code>boolean \| cdktn.IResolvable</code> | Indicates whether feature flag changes require approval in this environment. Defaults to `false`. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.subjectAuthorizationOidcProviderId">subjectAuthorizationOidcProviderId</a></code> | <code>string</code> | The associated Custom OIDC provider ID, or `null` when no provider is associated. |
| <code><a href="#@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.subjectAuthorizationState">subjectAuthorizationState</a></code> | <code>string</code> | Whether assignment requests for this environment require subject authorization. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

The name of the environment.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#name | FeatureFlagEnvironment#name}

---

##### `queries`<sup>Required</sup> <a name="queries" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.queries"></a>

```typescript
public readonly queries: string[];
```

- *Type:* string[]

List of queries to define the environment scope.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#queries | FeatureFlagEnvironment#queries}

---

##### `isProduction`<sup>Optional</sup> <a name="isProduction" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.isProduction"></a>

```typescript
public readonly isProduction: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Indicates whether this is a production environment. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#is_production | FeatureFlagEnvironment#is_production}

---

##### `observeFullEvaluationData`<sup>Optional</sup> <a name="observeFullEvaluationData" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.observeFullEvaluationData"></a>

```typescript
public readonly observeFullEvaluationData: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Indicates whether feature flag evaluation events include original targeting identifiers and full evaluation context.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#observe_full_evaluation_data | FeatureFlagEnvironment#observe_full_evaluation_data}

---

##### `requireFeatureFlagApproval`<sup>Optional</sup> <a name="requireFeatureFlagApproval" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.requireFeatureFlagApproval"></a>

```typescript
public readonly requireFeatureFlagApproval: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Indicates whether feature flag changes require approval in this environment. Defaults to `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#require_feature_flag_approval | FeatureFlagEnvironment#require_feature_flag_approval}

---

##### `subjectAuthorizationOidcProviderId`<sup>Optional</sup> <a name="subjectAuthorizationOidcProviderId" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.subjectAuthorizationOidcProviderId"></a>

```typescript
public readonly subjectAuthorizationOidcProviderId: string;
```

- *Type:* string

The associated Custom OIDC provider ID, or `null` when no provider is associated.

Disabled environments may retain a provider association.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#subject_authorization_oidc_provider_id | FeatureFlagEnvironment#subject_authorization_oidc_provider_id}

---

##### `subjectAuthorizationState`<sup>Optional</sup> <a name="subjectAuthorizationState" id="@cdktn/provider-datadog.featureFlagEnvironment.FeatureFlagEnvironmentConfig.property.subjectAuthorizationState"></a>

```typescript
public readonly subjectAuthorizationState: string;
```

- *Type:* string

Whether assignment requests for this environment require subject authorization.

Allowed values are `disabled` and `enabled`. Enabling requires a provider ID formatted as a nonzero UUID. If omitted on create, defaults to `disabled`. If omitted on update, the stored state is preserved. `null` is not accepted. This setting applies only to the current Datadog site and is not copied to other sites. Before you enable it, configure an eligible Custom OIDC provider in the same organization and site, and verify that the provider's keys are published. Assignment requests fail when the required verification configuration is unavailable. Valid values are `disabled`, `enabled`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag_environment#subject_authorization_state | FeatureFlagEnvironment#subject_authorization_state}

---



