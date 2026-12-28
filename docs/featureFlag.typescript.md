# `featureFlag` Submodule <a name="`featureFlag` Submodule" id="@cdktn/provider-datadog.featureFlag"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### FeatureFlag <a name="FeatureFlag" id="@cdktn/provider-datadog.featureFlag.FeatureFlag"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag | datadog_feature_flag}.

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

new featureFlag.FeatureFlag(scope: Construct, id: string, config: FeatureFlagConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig">FeatureFlagConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig">FeatureFlagConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants">putVariants</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDefaultVariantKey">resetDefaultVariantKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDescription">resetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDistributionChannel">resetDistributionChannel</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetJsonSchema">resetJsonSchema</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetRequireApproval">resetRequireApproval</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.resetTags">resetTags</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `putVariants` <a name="putVariants" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants"></a>

```typescript
public putVariants(value: IResolvable | {[ key: string ]: FeatureFlagVariants}): void
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.putVariants.parameter.value"></a>

- *Type:* cdktn.IResolvable | {[ key: string ]: <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>}

---

##### `resetDefaultVariantKey` <a name="resetDefaultVariantKey" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDefaultVariantKey"></a>

```typescript
public resetDefaultVariantKey(): void
```

##### `resetDescription` <a name="resetDescription" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDescription"></a>

```typescript
public resetDescription(): void
```

##### `resetDistributionChannel` <a name="resetDistributionChannel" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetDistributionChannel"></a>

```typescript
public resetDistributionChannel(): void
```

##### `resetJsonSchema` <a name="resetJsonSchema" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetJsonSchema"></a>

```typescript
public resetJsonSchema(): void
```

##### `resetRequireApproval` <a name="resetRequireApproval" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetRequireApproval"></a>

```typescript
public resetRequireApproval(): void
```

##### `resetTags` <a name="resetTags" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.resetTags"></a>

```typescript
public resetTags(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a FeatureFlag resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

featureFlag.FeatureFlag.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

featureFlag.FeatureFlag.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

featureFlag.FeatureFlag.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

featureFlag.FeatureFlag.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a FeatureFlag resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the FeatureFlag to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing FeatureFlag that should be imported.

Refer to the {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the FeatureFlag to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.archived">archived</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformManaged">terraformManaged</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variants">variants</a></code> | <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap">FeatureFlagVariantsMap</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKeyInput">defaultVariantKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.descriptionInput">descriptionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannelInput">distributionChannelInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchemaInput">jsonSchemaInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApprovalInput">requireApprovalInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tagsInput">tagsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueTypeInput">valueTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variantsInput">variantsInput</a></code> | <code>cdktn.IResolvable \| {[ key: string ]: <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>}</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKey">defaultVariantKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.description">description</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannel">distributionChannel</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchema">jsonSchema</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApproval">requireApproval</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tags">tags</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueType">valueType</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `archived`<sup>Required</sup> <a name="archived" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.archived"></a>

```typescript
public readonly archived: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `terraformManaged`<sup>Required</sup> <a name="terraformManaged" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.terraformManaged"></a>

```typescript
public readonly terraformManaged: IResolvable;
```

- *Type:* cdktn.IResolvable

---

##### `variants`<sup>Required</sup> <a name="variants" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variants"></a>

```typescript
public readonly variants: FeatureFlagVariantsMap;
```

- *Type:* <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap">FeatureFlagVariantsMap</a>

---

##### `defaultVariantKeyInput`<sup>Optional</sup> <a name="defaultVariantKeyInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKeyInput"></a>

```typescript
public readonly defaultVariantKeyInput: string;
```

- *Type:* string

---

##### `descriptionInput`<sup>Optional</sup> <a name="descriptionInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.descriptionInput"></a>

```typescript
public readonly descriptionInput: string;
```

- *Type:* string

---

##### `distributionChannelInput`<sup>Optional</sup> <a name="distributionChannelInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannelInput"></a>

```typescript
public readonly distributionChannelInput: string;
```

- *Type:* string

---

##### `jsonSchemaInput`<sup>Optional</sup> <a name="jsonSchemaInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchemaInput"></a>

```typescript
public readonly jsonSchemaInput: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `requireApprovalInput`<sup>Optional</sup> <a name="requireApprovalInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApprovalInput"></a>

```typescript
public readonly requireApprovalInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `tagsInput`<sup>Optional</sup> <a name="tagsInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tagsInput"></a>

```typescript
public readonly tagsInput: string[];
```

- *Type:* string[]

---

##### `valueTypeInput`<sup>Optional</sup> <a name="valueTypeInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueTypeInput"></a>

```typescript
public readonly valueTypeInput: string;
```

- *Type:* string

---

##### `variantsInput`<sup>Optional</sup> <a name="variantsInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.variantsInput"></a>

```typescript
public readonly variantsInput: IResolvable | {[ key: string ]: FeatureFlagVariants};
```

- *Type:* cdktn.IResolvable | {[ key: string ]: <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>}

---

##### `defaultVariantKey`<sup>Required</sup> <a name="defaultVariantKey" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.defaultVariantKey"></a>

```typescript
public readonly defaultVariantKey: string;
```

- *Type:* string

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

---

##### `distributionChannel`<sup>Required</sup> <a name="distributionChannel" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.distributionChannel"></a>

```typescript
public readonly distributionChannel: string;
```

- *Type:* string

---

##### `jsonSchema`<sup>Required</sup> <a name="jsonSchema" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.jsonSchema"></a>

```typescript
public readonly jsonSchema: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `requireApproval`<sup>Required</sup> <a name="requireApproval" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.requireApproval"></a>

```typescript
public readonly requireApproval: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `tags`<sup>Required</sup> <a name="tags" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tags"></a>

```typescript
public readonly tags: string[];
```

- *Type:* string[]

---

##### `valueType`<sup>Required</sup> <a name="valueType" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.valueType"></a>

```typescript
public readonly valueType: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-datadog.featureFlag.FeatureFlag.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### FeatureFlagConfig <a name="FeatureFlagConfig" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.Initializer"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

const featureFlagConfig: featureFlag.FeatureFlagConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.key">key</a></code> | <code>string</code> | Stable flag key used by applications. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.name">name</a></code> | <code>string</code> | Display name of the flag. String length must be at least 1. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.valueType">valueType</a></code> | <code>string</code> | Variant value type. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.variants">variants</a></code> | <code>cdktn.IResolvable \| {[ key: string ]: <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>}</code> | Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes). |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.defaultVariantKey">defaultVariantKey</a></code> | <code>string</code> | Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.description">description</a></code> | <code>string</code> | Description of the flag. Removing this attribute clears it. Defaults to `""`. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.distributionChannel">distributionChannel</a></code> | <code>string</code> | SDK availability. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.jsonSchema">jsonSchema</a></code> | <code>string</code> | JSON schema for JSON-type variant values. Removing this attribute clears the schema. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.requireApproval">requireApproval</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether UI changes to this flag require approval. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.tags">tags</a></code> | <code>string[]</code> | Complete set of tags, including any `team:<team-handle>` tag that sets the owning team. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

Stable flag key used by applications.

Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#key | FeatureFlag#key}

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Display name of the flag. String length must be at least 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name | FeatureFlag#name}

---

##### `valueType`<sup>Required</sup> <a name="valueType" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.valueType"></a>

```typescript
public readonly valueType: string;
```

- *Type:* string

Variant value type.

Cannot be changed after creation. Declare a separate resource to create a new flag while keeping this flag. Valid values are `BOOLEAN`, `INTEGER`, `NUMERIC`, `STRING`, `JSON`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value_type | FeatureFlag#value_type}

---

##### `variants`<sup>Required</sup> <a name="variants" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.variants"></a>

```typescript
public readonly variants: IResolvable | {[ key: string ]: FeatureFlagVariants};
```

- *Type:* cdktn.IResolvable | {[ key: string ]: <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>}

Complete set of variants keyed by stable variant key (1–200 UTF-8 bytes).

Boolean flags require one true and one false variant. Use the optional default_variant_key to choose the initial default variant of the environments that exist at creation. A name cannot move from one existing variant to another in the same apply (for example, swapping two names); rename through an unused name in separate applies.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#variants | FeatureFlag#variants}

---

##### `defaultVariantKey`<sup>Optional</sup> <a name="defaultVariantKey" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.defaultVariantKey"></a>

```typescript
public readonly defaultVariantKey: string;
```

- *Type:* string

Key of the initial default variant for every Datadog environment that exists when Terraform creates the flag.

Must match a key in variants. When omitted, creation uses the API's implicit default: the true variant for BOOLEAN flags (the Datadog UI instead starts new BOOLEAN flags on false), otherwise the alphabetically first variant key. Applies only at creation: environments created later don't use it, and each environment's default is then managed in Datadog. Changing it, or adding it to a flag that already exists, fails at plan time; the flag is never replaced. Removing it from the configuration changes nothing; state keeps the value used at creation. It is not returned by Datadog, so import leaves it unset.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#default_variant_key | FeatureFlag#default_variant_key}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.description"></a>

```typescript
public readonly description: string;
```

- *Type:* string

Description of the flag. Removing this attribute clears it. Defaults to `""`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#description | FeatureFlag#description}

---

##### `distributionChannel`<sup>Optional</sup> <a name="distributionChannel" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.distributionChannel"></a>

```typescript
public readonly distributionChannel: string;
```

- *Type:* string

SDK availability.

When omitted, creation uses the server default and updates preserve the current availability. Valid values are `ALL`, `CLIENT`, `SERVER`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#distribution_channel | FeatureFlag#distribution_channel}

---

##### `jsonSchema`<sup>Optional</sup> <a name="jsonSchema" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.jsonSchema"></a>

```typescript
public readonly jsonSchema: string;
```

- *Type:* string

JSON schema for JSON-type variant values. Removing this attribute clears the schema.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#json_schema | FeatureFlag#json_schema}

---

##### `requireApproval`<sup>Optional</sup> <a name="requireApproval" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.requireApproval"></a>

```typescript
public readonly requireApproval: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether UI changes to this flag require approval.

When omitted, creation uses the server default and updates preserve the current setting. Terraform applies synchronously using the caller's approval override permission, even when this setting is true. Disabling approval requires approval override permission.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#require_approval | FeatureFlag#require_approval}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-datadog.featureFlag.FeatureFlagConfig.property.tags"></a>

```typescript
public readonly tags: string[];
```

- *Type:* string[]

Complete set of tags, including any `team:<team-handle>` tag that sets the owning team.

Removing this attribute clears all tags, including the owning team.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#tags | FeatureFlag#tags}

---

### FeatureFlagVariants <a name="FeatureFlagVariants" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.Initializer"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

const featureFlagVariants: featureFlag.FeatureFlagVariants = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.name">name</a></code> | <code>string</code> | Unique, nonempty display name within the flag, at most 200 UTF-8 bytes. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.value">value</a></code> | <code>string</code> | JSON-encoded variant value, typically jsonencode(...). JSON flags require an object. STRING values may be empty. Boolean values cannot change in place. |

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

Unique, nonempty display name within the flag, at most 200 UTF-8 bytes.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#name | FeatureFlag#name}

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariants.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

JSON-encoded variant value, typically jsonencode(...). JSON flags require an object. STRING values may be empty. Boolean values cannot change in place.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/datadog/datadog/4.35.0/docs/resources/feature_flag#value | FeatureFlag#value}

---

## Classes <a name="Classes" id="Classes"></a>

### FeatureFlagVariantsMap <a name="FeatureFlagVariantsMap" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

new featureFlag.FeatureFlagVariantsMap(terraformResource: IInterpolatingParent, terraformAttribute: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get">get</a></code> | *No description.* |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get"></a>

```typescript
public get(key: string): FeatureFlagVariantsOutputReference
```

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.get.parameter.key"></a>

- *Type:* string

the key of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| {[ key: string ]: <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>}</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsMap.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | {[ key: string ]: FeatureFlagVariants};
```

- *Type:* cdktn.IResolvable | {[ key: string ]: <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>}

---


### FeatureFlagVariantsOutputReference <a name="FeatureFlagVariantsOutputReference" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer"></a>

```typescript
import { featureFlag } from '@cdktn/provider-datadog'

new featureFlag.FeatureFlagVariantsOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectKey: string)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.complexObjectKey">complexObjectKey</a></code> | <code>string</code> | the key of this item in the map. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectKey`<sup>Required</sup> <a name="complexObjectKey" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.Initializer.parameter.complexObjectKey"></a>

- *Type:* string

the key of this item in the map.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.nameInput">nameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.valueInput">valueInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.value">value</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.internalValue">internalValue</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `nameInput`<sup>Optional</sup> <a name="nameInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.nameInput"></a>

```typescript
public readonly nameInput: string;
```

- *Type:* string

---

##### `valueInput`<sup>Optional</sup> <a name="valueInput" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.valueInput"></a>

```typescript
public readonly valueInput: string;
```

- *Type:* string

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.value"></a>

```typescript
public readonly value: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-datadog.featureFlag.FeatureFlagVariantsOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: IResolvable | FeatureFlagVariants;
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-datadog.featureFlag.FeatureFlagVariants">FeatureFlagVariants</a>

---



